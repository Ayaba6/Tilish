import React, { useEffect, useState } from 'react';
import { usePlayerStore, currentNodeIndex, currentStreak, nextHeartInMs } from '../store/usePlayerStore';
import { PATH, CITIES } from '../data/journey';
import { MAX_HEARTS } from '../config';
import { dayKey, formatDuration } from '../engine/dates';

export const TopBar: React.FC = () => {
  const s = usePlayerStore();
  const [, tick] = useState(0);

  useEffect(() => {
    s.syncHearts();
    const id = setInterval(() => {
      usePlayerStore.getState().syncHearts();
      tick((t) => t + 1);
    }, 30000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const idx = currentNodeIndex(s.completed);
  const city = PATH[Math.min(idx, PATH.length - 1)]?.city ?? CITIES[0];
  const streak = currentStreak(s);
  const activeToday = s.lastActiveDay === dayKey();
  const todayXp = s.xpByDay[dayKey()] ?? 0;
  const goal = s.profile?.dailyGoal ?? 20;
  const nextHeart = nextHeartInMs(s);

  return (
    <header className="sticky top-0 z-20 pt-[var(--sat)] bg-white/95 backdrop-blur border-b-2 border-slate-100">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between font-black">
        <div className="flex items-center gap-1.5 text-slate-600" title={`Étape actuelle : ${city.name}`}>
          <span className="text-2xl">{city.flag}</span>
          <span className="text-sm hidden min-[380px]:inline">{city.name}</span>
        </div>
        <div
          className={`flex items-center gap-1 ${activeToday ? 'text-orange-500' : 'text-slate-300'}`}
          title={activeToday ? 'Série en cours' : 'Fais une leçon aujourd’hui pour garder ta série'}
        >
          <span className={`text-xl ${activeToday ? '' : 'grayscale'}`}>🔥</span>
          {streak}
        </div>
        <div className="flex items-center gap-1 text-amber-500" title="XP du jour / objectif">
          <span className="text-xl">⚡</span>
          {todayXp}
          <span className="text-slate-300 text-xs">/{goal}</span>
        </div>
        <div
          className="flex items-center gap-1 text-rose-500"
          title={s.hearts >= MAX_HEARTS ? 'Vies au maximum' : `Prochaine vie dans ${formatDuration(nextHeart)}`}
        >
          <span className="text-xl">❤️</span>
          {s.hearts}
        </div>
      </div>
    </header>
  );
};
