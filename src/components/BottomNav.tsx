import React from 'react';
import { usePlayerStore, type Tab } from '../store/usePlayerStore';

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: 'path', label: 'Voyage', emoji: '🗺️' },
  { id: 'practice', label: 'Révision', emoji: '🧠' },
  { id: 'guide', label: 'Guide', emoji: '📖' },
  { id: 'passport', label: 'Passeport', emoji: '🛂' },
];

export const BottomNav: React.FC = () => {
  const { tab, setTab } = usePlayerStore();
  return (
    <nav className="fixed bottom-0 inset-x-0 z-20 bg-white border-t-2 border-slate-100">
      <div className="max-w-lg mx-auto flex justify-around py-2 pb-[max(0.5rem,var(--sab))]">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl border-2 cursor-pointer transition
              ${tab === t.id ? 'border-sky-300 bg-sky-50 text-sky-600' : 'border-transparent text-slate-400 hover:bg-slate-50'}`}
          >
            <span className="text-2xl">{t.emoji}</span>
            <span className="text-[11px] font-black uppercase tracking-wide">{t.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
