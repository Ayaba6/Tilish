import React from 'react';
import { usePlayerStore, currentStreak, learnedWords, totalWords } from '../store/usePlayerStore';
import { CITIES } from '../data/journey';
import { DAILY_GOALS } from '../config';
import { lastSevenDays } from '../engine/dates';
import { InstallButton } from '../components/InstallButton';
import { PRIVACY_URL } from '../config';

export const PassportScreen: React.FC = () => {
  const s = usePlayerStore();
  if (!s.profile) return null;
  const words = learnedWords(s.completed).length;
  const visited = CITIES.filter((c) => s.completed[c.boss.id]).length;
  const days = lastSevenDays();
  const maxXp = Math.max(s.profile.dailyGoal, ...days.map((d) => s.xpByDay[d.key] ?? 0));
  const since = new Date(s.profile.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  const stats = [
    { emoji: '🔥', value: currentStreak(s), label: 'Jours d’affilée' },
    { emoji: '⚡', value: s.xpTotal, label: 'XP au total' },
    { emoji: '📚', value: `${words}/${totalWords}`, label: 'Mots appris' },
    { emoji: '🌍', value: `${visited}/${CITIES.length}`, label: 'Villes validées' },
  ];

  return (
    <div className="px-4 pt-6 pb-[calc(8rem+var(--sab))] flex flex-col gap-6">
      {/* Couverture du passeport */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-emerald-900 text-white p-5 border-b-4 border-emerald-950 flex items-center gap-4">
        <div className="w-20 h-20 rounded-2xl bg-white/15 flex items-center justify-center text-5xl">{s.profile.avatar}</div>
        <div>
          <div className="text-xs font-black uppercase tracking-widest text-emerald-200">Passeport de voyageur</div>
          <div className="text-2xl font-black">{s.profile.name}</div>
          <div className="text-sm font-semibold text-emerald-200">Voyageur depuis {since}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((st) => (
          <div key={st.label} className="rounded-2xl border-2 border-slate-200 p-3 flex items-center gap-3">
            <span className="text-3xl">{st.emoji}</span>
            <div>
              <div className="text-xl font-black text-slate-800">{st.value}</div>
              <div className="text-xs font-bold text-slate-400">{st.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tampons */}
      <div>
        <h2 className="font-black text-slate-700 mb-3">Mes tampons</h2>
        <div className="grid grid-cols-3 gap-3">
          {CITIES.map((c, i) => {
            const done = s.completed[c.boss.id];
            return (
              <div
                key={c.id}
                className={`aspect-square rounded-full border-4 border-double flex flex-col items-center justify-center
                  ${done ? '' : 'border-slate-200 text-slate-300'}`}
                style={done ? { borderColor: c.color, color: c.color, transform: `rotate(${[-8, 6, -4][i % 3]}deg)` } : undefined}
              >
                <span className={`text-3xl ${done ? '' : 'grayscale opacity-30'}`}>{c.flag}</span>
                <span className="text-[10px] font-black uppercase">{done ? c.name : '???'}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Semaine */}
      <div>
        <h2 className="font-black text-slate-700 mb-3">Ma semaine</h2>
        <div className="rounded-2xl border-2 border-slate-200 p-4">
          <div className="flex items-end justify-between gap-2 h-32">
            {days.map((d, i) => {
              const xp = s.xpByDay[d.key] ?? 0;
              const reached = xp >= s.profile!.dailyGoal;
              return (
                <div key={d.key} className="flex-1 flex flex-col items-center justify-end gap-1 h-full">
                  <span className="text-[10px] font-black text-slate-400">{xp || ''}</span>
                  <div
                    className={`w-full rounded-lg ${reached ? 'bg-amber-400' : xp ? 'bg-sky-400' : 'bg-slate-100'}`}
                    style={{ height: `${Math.max(6, (xp / maxXp) * 100)}%` }}
                  />
                  <span className={`text-xs font-black ${i === 6 ? 'text-sky-500' : 'text-slate-400'}`}>{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Objectif */}
      <div>
        <h2 className="font-black text-slate-700 mb-3">Objectif quotidien</h2>
        <div className="grid grid-cols-2 gap-2">
          {DAILY_GOALS.map((g) => (
            <button
              key={g.xp}
              onClick={() => s.setDailyGoal(g.xp)}
              className={`rounded-2xl border-2 border-b-4 p-3 text-left cursor-pointer
                ${s.profile!.dailyGoal === g.xp ? 'border-sky-400 bg-sky-50' : 'border-slate-200 hover:bg-slate-50'}`}
            >
              <div className="font-black text-slate-700">
                {g.emoji} {g.label}
              </div>
              <div className="text-xs font-bold text-slate-400">{g.xp} XP / jour</div>
            </button>
          ))}
        </div>
      </div>

      <InstallButton />

      <button
        onClick={() => {
          if (confirm('Effacer tout ton voyage et recommencer à zéro ?')) s.resetAll();
        }}
        className="text-xs text-slate-400 underline cursor-pointer"
      >
        Recommencer le voyage à zéro
      </button>

      <a
        href={PRIVACY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-slate-400 underline text-center"
      >
        Politique de confidentialité
      </a>
    </div>
  );
};
