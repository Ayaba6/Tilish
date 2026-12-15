import React from 'react';
import { Lock, Star } from 'lucide-react';
import { LEVELS, STAGES } from '../data/levels';
import { useGameStore, getWeakWords } from '../store/useGameStore';
import { WeakWordsBadge } from './WeakWordsBadge';
import { InstallButton } from './InstallButton';

const Stars: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3].map((i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i <= count ? 'text-amber-300 fill-amber-300' : 'text-white/30'}`}
      />
    ))}
  </div>
);

export const LevelMap: React.FC = () => {
  const { unlockedLevel, stars, wordStats, startLevel, startReview, resetProgress } = useGameStore();
  const totalStars = Object.values(stars).reduce((a, b) => a + b, 0);
  const weakCount = getWeakWords(wordStats).length;

  return (
    <div className="min-h-screen bg-emerald-950 text-slate-100 p-4 max-w-md mx-auto flex flex-col gap-6">
      <header className="flex items-center justify-between pt-2">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            Til<span className="text-amber-400">ish</span>
          </h1>
          <p className="text-emerald-200/70 text-sm">Apprends l’anglais, une tuile à la fois</p>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-950/70 border border-amber-700 rounded-xl px-3 py-2">
          <Star className="w-5 h-5 text-amber-300 fill-amber-300" />
          <span className="font-black">
            {totalStars}
            <span className="text-amber-200/50 text-xs"> / {LEVELS.length * 3}</span>
          </span>
        </div>
      </header>

      <InstallButton />

      <WeakWordsBadge weakWordsCount={weakCount} onReview={startReview} />

      {STAGES.map((stage) => {
        const levels = LEVELS.filter((l) => l.stage === stage.id);
        const stageLocked = levels[0].id > unlockedLevel;
        return (
          <section key={stage.id} className={stageLocked ? 'opacity-60' : ''}>
            <h2 className="text-lg font-black flex items-center gap-2">
              {stageLocked && <Lock className="w-4 h-4" />}
              {stage.name}
            </h2>
            <p className="text-xs text-emerald-200/60 mb-3">{stage.description}</p>
            <div className="grid grid-cols-3 gap-3">
              {levels.map((level) => {
                const locked = level.id > unlockedLevel;
                const isCurrent = level.id === unlockedLevel;
                return (
                  <button
                    key={level.id}
                    disabled={locked}
                    onClick={() => startLevel(level.id)}
                    className={`relative rounded-2xl border-2 p-2 aspect-square flex flex-col items-center justify-center gap-1
                      transition active:scale-95
                      ${locked
                        ? 'bg-emerald-900/50 border-emerald-800 cursor-not-allowed'
                        : `bg-gradient-to-b ${stage.accent} shadow-lg cursor-pointer`}
                      ${isCurrent ? 'ring-4 ring-amber-400/70 animate-[pulse_2s_ease-in-out_infinite]' : ''}`}
                  >
                    <span className="absolute top-1.5 left-2 text-[10px] font-black text-white/70">{level.id}</span>
                    {locked ? (
                      <Lock className="w-6 h-6 text-emerald-700" />
                    ) : (
                      <span className="text-3xl">{level.emoji}</span>
                    )}
                    <span className="text-[10px] font-bold leading-tight text-center line-clamp-2">
                      {level.title}
                    </span>
                    {!locked && <Stars count={stars[level.id] ?? 0} />}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <footer className="text-center pb-4">
        <button
          onClick={() => {
            if (confirm('Effacer toute ta progression ?')) resetProgress();
          }}
          className="text-xs text-emerald-200/40 underline cursor-pointer"
        >
          Réinitialiser la progression
        </button>
      </footer>
    </div>
  );
};
