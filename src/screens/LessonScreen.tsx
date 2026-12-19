import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Heart, CheckCircle2, XCircle } from 'lucide-react';
import type { AnswerStatus, Exercise } from '../types';
import { usePlayerStore, type CompletionSummary } from '../store/usePlayerStore';
import { checkAnswer, SPEAK_SKIP } from '../engine/exercises';
import { ExerciseView } from '../exercises/ExerciseView';
import { Button } from '../components/ui';
import { setAccent, speak } from '../utils/speech';
import { sfx } from '../utils/sfx';
import { pick } from '../engine/random';
import { CITIES } from '../data/journey';
import { ads } from '../ads/ads';
import { askReminderPermission } from '../native/reminders';
import { useUiStore } from '../store/useUiStore';

const PRAISE = ['Excellent !', 'Parfait !', 'Bien joué !', 'Super !', 'Bravo !'];
type Phase = 'intro' | 'play' | 'result' | 'nohearts';

export const LessonScreen: React.FC = () => {
  const session = usePlayerStore((s) => s.session)!;
  const hearts = usePlayerStore((s) => s.hearts);
  const { loseHeart, recordAnswer, completeSession, applyPlacement, endSession, restoreHeart, registerLessonForAd } =
    usePlayerStore();

  const [queue, setQueue] = useState<Exercise[]>(session.exercises);
  const [pos, setPos] = useState(0);
  const [value, setValue] = useState<string | null>(null);
  const [status, setStatus] = useState<AnswerStatus>('idle');
  const [feedback, setFeedback] = useState<{ title: string; solution: string; tip?: string }>({ title: '', solution: '' });
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [scores, setScores] = useState<Record<string, { correct: number; total: number }>>({});
  const [phase, setPhase] = useState<Phase>(session.kind === 'boss' ? 'intro' : 'play');
  const [summary, setSummary] = useState<CompletionSummary | null>(null);
  const startedAt = useRef(Date.now());

  const total = session.exercises.length;
  const ex = queue[pos];
  const usesHearts = session.kind === 'lesson' || session.kind === 'boss';
  const isPlacement = session.kind === 'placement';

  useEffect(() => {
    setAccent(session.city?.accent ?? 'en-US');
  }, [session.city]);

  const check = useCallback(() => {
    if (!ex || value === null || status !== 'idle') return;
    // « Je ne peux pas parler maintenant » : on retire aussi les autres exercices oraux de la session
    if (ex.kind === 'speak' && value === SPEAK_SKIP) {
      const removed = queue.filter((e, i) => i > pos && e.kind === 'speak').length;
      setQueue((q) => q.filter((e, i) => i <= pos || e.kind !== 'speak'));
      setCorrectCount((c) => c + 1 + removed);
      setStatus('correct');
      setFeedback({ title: 'Pas de souci !', solution: '' });
      return;
    }
    const { correct, solution, tip } = checkAnswer(ex, value);
    setStatus(correct ? 'correct' : 'wrong');
    setFeedback({ title: correct ? pick(PRAISE) : 'Pas tout à fait…', solution, tip });
    recordAnswer(ex.wordIds, correct);

    if (isPlacement && ex.cityId) {
      const prev = scores[ex.cityId] ?? { correct: 0, total: 0 };
      setScores({ ...scores, [ex.cityId]: { correct: prev.correct + (correct ? 1 : 0), total: prev.total + 1 } });
    }

    if (correct) {
      sfx.correct();
      setCorrectCount((c) => c + 1);
      if (ex.kind === 'order' || ex.kind === 'fill') speak(ex.sentence.en);
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      if (usesHearts) loseHeart();
      // Les erreurs reviennent à la fin de la leçon
      if (!isPlacement) setQueue((q) => [...q, { ...ex, key: `${ex.key}-r${q.length}` }]);
    }
  }, [ex, value, status, pos, queue, isPlacement, scores, usesHearts, loseHeart, recordAnswer]);

  const finish = useCallback(() => {
    const result = isPlacement ? applyPlacement(scores) : completeSession(mistakes);
    setSummary(result);
    setPhase('result');
    sfx.complete();
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.35 } });
  }, [isPlacement, applyPlacement, completeSession, scores, mistakes]);

  const advance = useCallback(() => {
    if (pos + 1 >= queue.length) {
      finish();
      return;
    }
    setPos(pos + 1);
    setValue(null);
    setStatus('idle');
  }, [pos, queue.length, finish]);

  const next = useCallback(() => {
    if (usesHearts && usePlayerStore.getState().hearts <= 0) {
      setPhase('nohearts');
      return;
    }
    advance();
  }, [usesHearts, advance]);

  /** Pub récompensée : +1 vie et on reprend la leçon là où on en était. */
  const watchAdForHeart = async () => {
    if (await ads.showRewarded('heart')) {
      restoreHeart();
      setPhase('play');
      advance();
    }
  };

  /** Fin de leçon : une pub plein écran de temps en temps, jamais pendant la leçon. */
  const leave = async () => {
    await askReminderPermission();
    if (!isPlacement && registerLessonForAd()) await ads.showInterstitial('lesson_end');
    const done = summary?.cityCompleted;
    const next = done ? CITIES[CITIES.indexOf(done) + 1] : undefined;
    if (done && next) useUiStore.getState().startFlight(done.id, next.id);
    endSession();
  };

  // Entrée = Vérifier / Continuer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || phase !== 'play') return;
      if (status === 'idle') check();
      else next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, status, check, next]);

  const quit = () => {
    if (phase === 'result' || confirm('Quitter ? Ta progression dans cette leçon sera perdue.')) endSession();
  };

  if (phase === 'intro' && session.city) {
    const boss = session.city.boss;
    return (
      <Shell>
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 px-2">
          <span className="text-sm font-black uppercase tracking-widest" style={{ color: session.city.color }}>
            Défi de {session.city.name} {session.city.flag}
          </span>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="text-9xl">
            {boss.emoji}
          </motion.div>
          <h1 className="text-3xl font-black text-slate-800">{boss.situation}</h1>
          <p className="text-slate-500 font-semibold">
            Discute avec <b>{boss.character}</b> en anglais pour obtenir le tampon de {session.city.name} sur ton passeport !
          </p>
        </div>
        <Button full onClick={() => setPhase('play')}>C’est parti !</Button>
      </Shell>
    );
  }

  if (phase === 'nohearts') {
    return (
      <Shell>
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div className="text-8xl">💔</div>
          <h1 className="text-3xl font-black text-slate-800">Plus de vies !</h1>
          <p className="text-slate-500 font-semibold">
            {ads.available()
              ? 'Regarde une courte pub pour récupérer une vie et continuer ta leçon.'
              : 'Fais une révision pour regagner une vie, ou reviens un peu plus tard : une vie revient toutes les 30 minutes.'}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {ads.available() && (
            <Button full variant="gold" onClick={watchAdForHeart}>
              ▶️ Regarder une pub · +1 ❤️
            </Button>
          )}
          <Button full variant={ads.available() ? 'secondary' : 'primary'} onClick={endSession}>
            Retour au voyage
          </Button>
        </div>
      </Shell>
    );
  }

  if (phase === 'result' && summary) {
    return (
      <ResultView
        summary={summary}
        accuracy={Math.round((correctCount / Math.max(1, correctCount + mistakes)) * 100)}
        seconds={Math.round((Date.now() - startedAt.current) / 1000)}
        isPlacement={isPlacement}
        onContinue={leave}
      />
    );
  }

  const progress = isPlacement ? pos / total : Math.min(1, correctCount / total);

  return (
    <Shell>
      {/* En-tête */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={quit} className="text-slate-400 hover:text-slate-600 cursor-pointer" title="Quitter">
          <X className="w-7 h-7" />
        </button>
        <div className="flex-1 h-4 rounded-full bg-slate-200 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-emerald-500 relative"
            animate={{ width: `${Math.max(4, progress * 100)}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          >
            <span className="absolute inset-x-2 top-1 h-1 rounded-full bg-white/30" />
          </motion.div>
        </div>
        {usesHearts && (
          <div className="flex items-center gap-1 font-black text-rose-500">
            <Heart className="w-6 h-6 fill-rose-500" />
            {hearts}
          </div>
        )}
      </div>

      {/* Exercice */}
      <motion.div
        key={ex.key}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 overflow-y-auto pb-4"
      >
        <ExerciseView ex={ex} value={value} onChange={setValue} status={status} />
      </motion.div>

      {/* Pied : Vérifier / correction */}
      {status === 'idle' ? (
        <div className="pt-4 border-t-2 border-slate-100">
          <Button full disabled={value === null} onClick={check}>
            Vérifier
          </Button>
        </div>
      ) : (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          className={`-mx-4 -mb-[calc(1rem+var(--sab))] p-4 pb-[calc(1.5rem+var(--sab))] rounded-t-3xl ${status === 'correct' ? 'bg-emerald-100' : 'bg-rose-100'}`}
        >
          <div className={`flex items-start gap-3 mb-4 ${status === 'correct' ? 'text-emerald-700' : 'text-rose-700'}`}>
            {status === 'correct' ? <CheckCircle2 className="w-8 h-8 shrink-0" /> : <XCircle className="w-8 h-8 shrink-0" />}
            <div>
              <div className="text-xl font-black">{feedback.title}</div>
              {status === 'wrong' && feedback.solution && (
                <div className="font-semibold">
                  Bonne réponse : <span className="font-black">{feedback.solution}</span>
                </div>
              )}
              {feedback.tip && <div className="mt-1 text-sm font-bold text-slate-700">💡 {feedback.tip}</div>}
            </div>
          </div>
          <Button full variant={status === 'correct' ? 'primary' : 'danger'} onClick={next}>
            Continuer
          </Button>
        </motion.div>
      )}
    </Shell>
  );
};

const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-dvh bg-white flex flex-col px-4 pt-[calc(1rem+var(--sat))] pb-[calc(1rem+var(--sab))] max-w-lg mx-auto overflow-hidden">{children}</div>
);

const StatCard: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="flex-1 rounded-2xl border-2 overflow-hidden" style={{ borderColor: color }}>
    <div className="text-[11px] font-black uppercase text-white py-1 text-center" style={{ background: color }}>
      {label}
    </div>
    <div className="text-xl font-black text-center py-3" style={{ color }}>
      {value}
    </div>
  </div>
);

const ResultView: React.FC<{
  summary: CompletionSummary;
  accuracy: number;
  seconds: number;
  isPlacement: boolean;
  onContinue: () => void;
}> = ({ summary, accuracy, seconds, isPlacement, onContinue }) => {
  const addBonusXp = usePlayerStore((s) => s.addBonusXp);
  const [doubled, setDoubled] = useState(false);
  const canDouble = ads.available() && !isPlacement && summary.xp > 0 && !doubled;
  const doubleXp = async () => {
    if (await ads.showRewarded('double_xp')) {
      addBonusXp(summary.xp);
      setDoubled(true);
      sfx.complete();
    }
  };
  const city = summary.cityCompleted;
  const placed = summary.placedCity;
  const nextCity = city ? CITIES[CITIES.indexOf(city) + 1] : undefined;
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <Shell>
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5">
        {city ? (
          <>
            <motion.div
              initial={{ scale: 3, rotate: -40, opacity: 0 }}
              animate={{ scale: 1, rotate: -12, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 12 }}
              className="w-40 h-40 rounded-full border-[6px] border-double flex flex-col items-center justify-center"
              style={{ borderColor: city.color, color: city.color }}
            >
              <span className="text-5xl">{city.flag}</span>
              <span className="font-black uppercase text-sm tracking-widest">{city.name}</span>
              <span className="text-[10px] font-bold">VALIDÉ</span>
            </motion.div>
            <h1 className="text-3xl font-black text-slate-800">Tampon obtenu !</h1>
            <p className="text-slate-500 font-semibold">
              {nextCity
                ? `Tu as terminé ${city.name}. Prochaine destination : ${nextCity.name} ${nextCity.flag}`
                : 'Tu as terminé toutes les villes disponibles. Bravo, grand voyageur !'}
            </p>
          </>
        ) : isPlacement && placed ? (
          <>
            <div className="text-8xl">{placed.flag}</div>
            <h1 className="text-3xl font-black text-slate-800">Test terminé !</h1>
            <p className="text-slate-500 font-semibold">
              Ton voyage commence à <b>{placed.name}</b> (niveau {placed.cefr}).
            </p>
          </>
        ) : (
          <>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="text-8xl">
              🎉
            </motion.div>
            <h1 className="text-3xl font-black text-amber-500">Leçon terminée !</h1>
          </>
        )}

        {!isPlacement && (
          <div className="flex gap-3 w-full">
            <StatCard label="XP gagnés" value={`+${doubled ? summary.xp * 2 : summary.xp}`} color="#f59e0b" />
            <StatCard label="Précision" value={`${accuracy}%`} color="#10b981" />
            <StatCard label="Temps" value={time} color="#0ea5e9" />
          </div>
        )}

        {summary.streakIncreased && summary.streak > 0 && (
          <div className="w-full rounded-2xl bg-orange-50 border-2 border-orange-200 p-3 flex items-center gap-3">
            <span className="text-4xl">🔥</span>
            <div className="text-left">
              <div className="font-black text-orange-600">{summary.streak} jour(s) d’affilée !</div>
              <div className="text-sm text-orange-500 font-semibold">Reviens demain pour continuer ta série.</div>
            </div>
          </div>
        )}
        {summary.goalJustReached && (
          <div className="w-full rounded-2xl bg-amber-50 border-2 border-amber-200 p-3 font-black text-amber-600">
            🎯 Objectif du jour atteint !
          </div>
        )}
        {summary.heartGained && (
          <div className="w-full rounded-2xl bg-rose-50 border-2 border-rose-200 p-3 font-black text-rose-500">
            ❤️ +1 vie récupérée
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3">
        {canDouble && (
          <Button full variant="gold" onClick={doubleXp}>
            🎁 Doubler mes XP · ▶️ pub
          </Button>
        )}
        {doubled && <div className="text-center font-black text-amber-500">⚡ XP doublés !</div>}
        <Button full onClick={onContinue}>
          Continuer
        </Button>
      </div>
    </Shell>
  );
};
