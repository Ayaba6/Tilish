import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { City, Session, Word, WordStats } from '../types';
import { CITIES, PATH, ALL_WORDS } from '../data/journey';
import { ADS, MAX_HEARTS, HEART_REFILL_MS, XP } from '../config';
import { dayKey, daysAgoKey } from '../engine/dates';
import { buildBoss, buildLesson, buildPlacement, buildReview, buildTraps, PLACEMENT_PER_CITY } from '../engine/exercises';
import { TRAPS_BY_CITY, trapStatId } from '../data/traps';
import { canSpeak } from '../native/voice';
import type { Trap } from '../types';
import { getWordWeight, isWeakWord, selectForReview } from '../engine/srs';

export interface Profile {
  name: string;
  avatar: string;
  dailyGoal: number;
  createdAt: number;
}

export type Tab = 'path' | 'practice' | 'guide' | 'passport';

export interface CompletionSummary {
  xp: number;
  streak: number;
  streakIncreased: boolean;
  dailyXp: number;
  dailyGoal: number;
  goalJustReached: boolean;
  cityCompleted?: City;
  placedCity?: City;
  heartGained?: boolean;
}

interface PlayerState {
  profile: Profile | null;
  completed: Record<string, boolean>;
  xpTotal: number;
  xpByDay: Record<string, number>;
  streak: number;
  lastActiveDay: string | null;
  hearts: number;
  heartsUpdatedAt: number;
  wordStats: Record<string, WordStats>;
  lessonsSinceAd: number;

  // État d'interface (non sauvegardé)
  tab: Tab;
  session: Session | null;

  createProfile: (p: Omit<Profile, 'createdAt'>) => void;
  setDailyGoal: (xp: number) => void;
  setTab: (tab: Tab) => void;
  startNode: (nodeId: string) => boolean;
  startReview: () => boolean;
  /** Mode « Pièges des francophones » */
  startTraps: () => boolean;
  startPlacement: () => void;
  endSession: () => void;
  syncHearts: () => void;
  loseHeart: () => void;
  recordAnswer: (wordIds: string[], correct: boolean) => void;
  completeSession: (mistakes: number) => CompletionSummary;
  applyPlacement: (scores: Record<string, { correct: number; total: number }>) => CompletionSummary;
  resetAll: () => void;
  /** Récompense d'une pub : +1 vie */
  restoreHeart: () => void;
  /** Récompense d'une pub : XP bonus (sans toucher à la série) */
  addBonusXp: (xp: number) => void;
  /** Compte les leçons terminées ; renvoie true quand une pub plein écran est due. */
  registerLessonForAd: () => boolean;
}

// ───────────── Sélecteurs ─────────────

/** Index du premier nœud non terminé (= la leçon en cours). */
export const currentNodeIndex = (completed: Record<string, boolean>) => {
  const i = PATH.findIndex((n) => !completed[n.id]);
  return i === -1 ? PATH.length : i;
};

export const currentStreak = (s: Pick<PlayerState, 'streak' | 'lastActiveDay'>) =>
  s.lastActiveDay === dayKey() || s.lastActiveDay === daysAgoKey(1) ? s.streak : 0;

export const learnedWords = (completed: Record<string, boolean>): Word[] =>
  CITIES.flatMap((c) => c.lessons.filter((l) => completed[l.id]).flatMap((l) => l.words));

export const weakWords = (completed: Record<string, boolean>, stats: Record<string, WordStats>) =>
  learnedWords(completed).filter((w) => isWeakWord(stats[w.id]));

/** Pièges débloqués : ceux des villes déjà commencées (au moins une leçon terminée). */
export const unlockedTraps = (completed: Record<string, boolean>): Trap[] =>
  CITIES.filter((c) => c.lessons.some((l) => completed[l.id])).flatMap((c) => TRAPS_BY_CITY[c.id] ?? []);

export const nextHeartInMs = (s: Pick<PlayerState, 'hearts' | 'heartsUpdatedAt'>) =>
  s.hearts >= MAX_HEARTS ? 0 : Math.max(0, HEART_REFILL_MS - (Date.now() - s.heartsUpdatedAt));

const INITIAL = {
  profile: null,
  completed: {},
  xpTotal: 0,
  xpByDay: {},
  streak: 0,
  lastActiveDay: null,
  hearts: MAX_HEARTS,
  heartsUpdatedAt: Date.now(),
  wordStats: {},
  lessonsSinceAd: 0,
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => {
      /** Ajoute de l'XP et met à jour la série de jours. */
      const reward = (xp: number) => {
        const today = dayKey();
        const { lastActiveDay, streak, xpByDay, xpTotal, profile } = get();
        const streakIncreased = lastActiveDay !== today;
        const newStreak = lastActiveDay === today ? streak : lastActiveDay === daysAgoKey(1) ? streak + 1 : 1;
        const before = xpByDay[today] ?? 0;
        const dailyXp = before + xp;
        const goal = profile?.dailyGoal ?? 20;
        set({
          xpTotal: xpTotal + xp,
          xpByDay: { ...xpByDay, [today]: dailyXp },
          streak: newStreak,
          lastActiveDay: today,
        });
        return {
          xp,
          streak: newStreak,
          streakIncreased,
          dailyXp,
          dailyGoal: goal,
          goalJustReached: before < goal && dailyXp >= goal,
        };
      };

      return {
        ...INITIAL,
        tab: 'path',
        session: null,

        createProfile: (p) => set({ profile: { ...p, createdAt: Date.now() } }),
        setDailyGoal: (xp) => {
          const { profile } = get();
          if (profile) set({ profile: { ...profile, dailyGoal: xp } });
        },
        setTab: (tab) => set({ tab }),

        startNode: (nodeId) => {
          const { completed, profile } = get();
          const node = PATH.find((n) => n.id === nodeId);
          if (!node || node.index > currentNodeIndex(completed)) return false;
          get().syncHearts();
          if (get().hearts <= 0) return false;
          const exercises = node.lesson
            ? buildLesson(node.lesson, node.city, canSpeak())
            : buildBoss(node.boss!, profile?.name ?? '', canSpeak());
          set({
            session: {
              kind: node.type === 'boss' ? 'boss' : 'lesson',
              title: node.lesson?.title ?? node.boss!.situation,
              nodeId,
              city: node.city,
              exercises,
            },
          });
          return true;
        },

        startReview: () => {
          const { completed, wordStats } = get();
          const learned = learnedWords(completed);
          if (learned.length < 3) return false;
          const words = selectForReview(learned, wordStats, 6);
          set({
            session: { kind: 'review', title: 'Révision', exercises: buildReview(words, learned) },
          });
          return true;
        },

        startTraps: () => {
          const { completed, wordStats } = get();
          const traps = unlockedTraps(completed);
          if (traps.length < 4) return false;
          const exercises = buildTraps(traps, (t) => getWordWeight(wordStats[trapStatId(t)]));
          set({ session: { kind: 'traps', title: 'Pièges des francophones', exercises } });
          return true;
        },

        startPlacement: () =>
          set({ session: { kind: 'placement', title: 'Test de niveau', exercises: buildPlacement(CITIES) } }),

        endSession: () => set({ session: null }),

        syncHearts: () => {
          const { hearts, heartsUpdatedAt } = get();
          if (hearts >= MAX_HEARTS) return;
          const gained = Math.floor((Date.now() - heartsUpdatedAt) / HEART_REFILL_MS);
          if (gained <= 0) return;
          const next = Math.min(MAX_HEARTS, hearts + gained);
          set({ hearts: next, heartsUpdatedAt: heartsUpdatedAt + gained * HEART_REFILL_MS });
        },

        loseHeart: () => {
          const { hearts } = get();
          set({
            hearts: Math.max(0, hearts - 1),
            ...(hearts >= MAX_HEARTS ? { heartsUpdatedAt: Date.now() } : {}),
          });
        },

        recordAnswer: (wordIds, correct) => {
          if (!wordIds.length) return;
          const stats = { ...get().wordStats };
          for (const id of new Set(wordIds)) {
            const prev = stats[id] ?? { errorCount: 0, successCount: 0, lastReviewed: 0 };
            stats[id] = {
              errorCount: prev.errorCount + (correct ? 0 : 1),
              successCount: prev.successCount + (correct ? 1 : 0),
              lastReviewed: Date.now(),
            };
          }
          set({ wordStats: stats });
        },

        completeSession: (mistakes) => {
          const { session, completed, hearts } = get();
          const perfect = mistakes === 0 ? XP.perfectBonus : 0;
          if (session?.kind === 'review' || session?.kind === 'traps') {
            const heartGained = hearts < MAX_HEARTS;
            if (heartGained) set({ hearts: hearts + 1 });
            return { ...reward(XP.review + perfect), heartGained };
          }
          const isBoss = session?.kind === 'boss';
          const nodeId = session?.nodeId;
          if (nodeId) set({ completed: { ...completed, [nodeId]: true } });
          const summary = reward((isBoss ? XP.boss : XP.lesson) + perfect);
          return isBoss && session?.city ? { ...summary, cityCompleted: session.city } : summary;
        },

        applyPlacement: (scores) => {
          const completed = { ...get().completed };
          let placed = CITIES[0];
          for (const city of CITIES) {
            const score = scores[city.id];
            placed = city;
            if (!score || score.correct < PLACEMENT_PER_CITY) break;
            PATH.filter((n) => n.city.id === city.id).forEach((n) => (completed[n.id] = true));
            const next = CITIES[CITIES.indexOf(city) + 1];
            if (next) placed = next;
          }
          set({ completed });
          return { ...reward(0), placedCity: placed };
        },

        restoreHeart: () => set({ hearts: Math.min(MAX_HEARTS, get().hearts + 1) }),

        addBonusXp: (xp) => {
          const today = dayKey();
          const { xpTotal, xpByDay } = get();
          set({ xpTotal: xpTotal + xp, xpByDay: { ...xpByDay, [today]: (xpByDay[today] ?? 0) + xp } });
        },

        registerLessonForAd: () => {
          const count = get().lessonsSinceAd + 1;
          const due = count >= ADS.interstitialEvery;
          set({ lessonsSinceAd: due ? 0 : count });
          return due;
        },

        resetAll: () => set({ ...INITIAL, heartsUpdatedAt: Date.now(), tab: 'path', session: null }),
      };
    },
    {
      name: 'tilish-player',
      partialize: (s) => ({
        profile: s.profile,
        completed: s.completed,
        xpTotal: s.xpTotal,
        xpByDay: s.xpByDay,
        streak: s.streak,
        lastActiveDay: s.lastActiveDay,
        hearts: s.hearts,
        heartsUpdatedAt: s.heartsUpdatedAt,
        wordStats: s.wordStats,
        lessonsSinceAd: s.lessonsSinceAd,
      }),
    },
  ),
);

export const totalWords = ALL_WORDS.length;
