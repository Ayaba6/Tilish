import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Level, Tile, Word, WordStats } from '../types/game';
import { MODE_TILE_TYPES } from '../types/game';
import { generateBoard, checkMatch, computeStars, shuffle } from '../utils/gameEngine';
import { isWeakWord, selectWordsWithSRS } from '../utils/srsEngine';
import { LEVELS, REVIEW_LEVEL_ID } from '../data/levels';
import { WORDS, WORDS_BY_ID } from '../data/words';
import { speakWord } from '../utils/speech';

type Screen = 'map' | 'game';

interface GameStore {
  // --- Progression (sauvegardée dans le navigateur) ---
  unlockedLevel: number;
  stars: Record<number, number>;
  wordStats: Record<string, WordStats>;

  // --- Partie en cours ---
  screen: Screen;
  level: Level | null;
  words: Word[];
  tiles: Tile[];
  selectedTiles: Tile[];
  score: number;
  mistakes: number;
  hintsLeft: number;
  shufflesLeft: number;
  isResolving: boolean;
  isCompleted: boolean;
  earnedStars: number;
  gameId: number;

  startLevel: (levelId: number) => void;
  startReview: () => void;
  restartLevel: () => void;
  nextLevel: () => void;
  backToMap: () => void;
  selectTile: (tileId: string) => void;
  undoLastMove: () => void;
  showHint: () => void;
  shuffleTiles: () => void;
  resetProgress: () => void;
}

const bumpStats = (
  map: Record<string, WordStats>,
  wordIds: string[],
  field: 'errorCount' | 'successCount',
): Record<string, WordStats> => {
  const next = { ...map };
  for (const id of new Set(wordIds)) {
    const prev = next[id] ?? { errorCount: 0, successCount: 0, lastReviewed: 0 };
    next[id] = { ...prev, [field]: prev[field] + 1, lastReviewed: Date.now() };
  }
  return next;
};

export const getWeakWords = (stats: Record<string, WordStats>): Word[] =>
  WORDS.filter((w) => isWeakWord(stats[w.id]));

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => {
      const launch = (level: Level, words: Word[]) => {
        set({
          screen: 'game',
          level,
          words,
          tiles: generateBoard(words, MODE_TILE_TYPES[level.mode]),
          selectedTiles: [],
          score: 0,
          mistakes: 0,
          hintsLeft: level.hints,
          shufflesLeft: level.shuffles,
          isResolving: false,
          isCompleted: false,
          earnedStars: 0,
          gameId: get().gameId + 1,
        });
      };

      const finishLevel = () => {
        const { level, mistakes, stars, unlockedLevel } = get();
        if (!level) return;
        const earned = computeStars(mistakes);
        const isReview = level.id === REVIEW_LEVEL_ID;
        set({
          isCompleted: true,
          earnedStars: earned,
          stars: isReview ? stars : { ...stars, [level.id]: Math.max(stars[level.id] ?? 0, earned) },
          unlockedLevel: isReview ? unlockedLevel : Math.max(unlockedLevel, level.id + 1),
        });
      };

      return {
        unlockedLevel: 1,
        stars: {},
        wordStats: {},

        screen: 'map',
        level: null,
        words: [],
        tiles: [],
        selectedTiles: [],
        score: 0,
        mistakes: 0,
        hintsLeft: 0,
        shufflesLeft: 0,
        isResolving: false,
        isCompleted: false,
        earnedStars: 0,
        gameId: 0,

        startLevel: (levelId) => {
          const level = LEVELS.find((l) => l.id === levelId);
          if (!level || levelId > get().unlockedLevel) return;
          launch(level, level.wordIds.map((id) => WORDS_BY_ID[id]));
        },

        startReview: () => {
          const weak = getWeakWords(get().wordStats);
          if (weak.length < 2) return;
          const words = selectWordsWithSRS(weak, get().wordStats, 6);
          launch(
            {
              id: REVIEW_LEVEL_ID,
              stage: 'intermediate',
              title: 'Révision',
              emoji: '🧠',
              wordIds: words.map((w) => w.id),
              mode: 'trio',
              hints: 3,
              shuffles: 3,
            },
            words,
          );
        },

        restartLevel: () => {
          const { level, words } = get();
          if (level?.id === REVIEW_LEVEL_ID) return get().startReview();
          if (level) launch(level, words);
        },

        nextLevel: () => {
          const { level } = get();
          const next = level ? LEVELS.find((l) => l.id === level.id + 1) : undefined;
          if (!level || level.id === REVIEW_LEVEL_ID || !next) return get().backToMap();
          get().startLevel(next.id);
        },

        backToMap: () => set({ screen: 'map', gameId: get().gameId + 1, isResolving: false }),

        selectTile: (tileId) => {
          const { tiles, selectedTiles, level, isResolving, isCompleted, gameId } = get();
          if (!level || isResolving || isCompleted) return;
          const target = tiles.find((t) => t.id === tileId);
          if (!target || target.isMatched || target.isSelected) return;

          const rackSize = MODE_TILE_TYPES[level.mode].length;
          const updated = [...selectedTiles, target];
          set({
            selectedTiles: updated,
            tiles: tiles.map((t) => (t.id === tileId ? { ...t, isSelected: true, isHint: false } : t)),
          });
          if (updated.length < rackSize) return;

          const isMatch = checkMatch(updated, rackSize);
          const ids = updated.map((t) => t.id);
          set({ isResolving: true });

          if (isMatch) {
            const word = WORDS_BY_ID[updated[0].wordId];
            if (word) speakWord(word.english);
          } else {
            set({
              mistakes: get().mistakes + 1,
              wordStats: bumpStats(get().wordStats, updated.map((t) => t.wordId), 'errorCount'),
              tiles: get().tiles.map((t) => (ids.includes(t.id) ? { ...t, isError: true } : t)),
              selectedTiles: updated.map((t) => ({ ...t, isError: true })),
            });
          }

          setTimeout(() => {
            if (get().gameId !== gameId) return; // partie abandonnée entre-temps
            if (isMatch) {
              const newTiles = get().tiles.map((t) =>
                ids.includes(t.id) ? { ...t, isMatched: true, isSelected: false, isHint: false } : t,
              );
              set({
                tiles: newTiles,
                selectedTiles: [],
                isResolving: false,
                score: get().score + 100,
                wordStats: bumpStats(get().wordStats, [updated[0].wordId], 'successCount'),
              });
              if (newTiles.every((t) => t.isMatched)) finishLevel();
            } else {
              set({
                tiles: get().tiles.map((t) =>
                  ids.includes(t.id) ? { ...t, isSelected: false, isError: false } : t,
                ),
                selectedTiles: [],
                isResolving: false,
              });
            }
          }, isMatch ? 450 : 700);
        },

        // Annuler : renvoie la dernière tuile du rack sur le plateau
        undoLastMove: () => {
          const { selectedTiles, tiles, isResolving } = get();
          if (isResolving || selectedTiles.length === 0) return;
          const last = selectedTiles[selectedTiles.length - 1];
          set({
            selectedTiles: selectedTiles.slice(0, -1),
            tiles: tiles.map((t) => (t.id === last.id ? { ...t, isSelected: false } : t)),
          });
        },

        // Indice : fait briller les tuiles d'un groupe valide (compatible avec le rack)
        showHint: () => {
          const { hintsLeft, tiles, selectedTiles, isResolving, gameId } = get();
          if (hintsLeft <= 0 || isResolving) return;
          const rackWord = selectedTiles[0]?.wordId;
          const rackIsConsistent = selectedTiles.every((t) => t.wordId === rackWord);
          const wordId = rackWord && rackIsConsistent
            ? rackWord
            : tiles.find((t) => !t.isMatched && !t.isSelected)?.wordId;
          if (!wordId) return;

          set({
            tiles: tiles.map((t) => (t.wordId === wordId && !t.isMatched && !t.isSelected ? { ...t, isHint: true } : t)),
            hintsLeft: hintsLeft - 1,
          });
          setTimeout(() => {
            if (get().gameId !== gameId) return;
            set({ tiles: get().tiles.map((t) => ({ ...t, isHint: false })) });
          }, 2000);
        },

        shuffleTiles: () => {
          const { shufflesLeft, tiles, isResolving } = get();
          if (shufflesLeft <= 0 || isResolving) return;
          set({ tiles: shuffle(tiles), shufflesLeft: shufflesLeft - 1 });
        },

        resetProgress: () => set({ unlockedLevel: 1, stars: {}, wordStats: {} }),
      };
    },
    {
      name: 'tilish-progress',
      partialize: (s) => ({ unlockedLevel: s.unlockedLevel, stars: s.stars, wordStats: s.wordStats }),
    },
  ),
);
