import React from 'react';
import { Volume2, Snail } from 'lucide-react';
import type { AnswerStatus } from '../types';
import { speak } from '../utils/speech';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'gold';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-emerald-500 text-white border-emerald-700 hover:bg-emerald-400',
  secondary: 'bg-white text-sky-500 border-slate-200 border-2 hover:bg-slate-50',
  danger: 'bg-rose-500 text-white border-rose-700 hover:bg-rose-400',
  ghost: 'bg-transparent text-slate-400 border-transparent hover:bg-slate-100',
  gold: 'bg-amber-400 text-amber-950 border-amber-600 hover:bg-amber-300',
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; full?: boolean }
> = ({ variant = 'primary', full, className = '', children, ...props }) => (
  <button
    {...props}
    className={`rounded-2xl border-b-4 px-5 py-3.5 font-extrabold uppercase tracking-wide text-sm
      transition active:translate-y-0.5 active:border-b-2 cursor-pointer select-none
      disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 disabled:cursor-not-allowed disabled:active:translate-y-0
      ${VARIANTS[variant]} ${full ? 'w-full' : ''} ${className}`}
  >
    {children}
  </button>
);

/** Carte de réponse (choix multiple) avec ses états : sélectionnée, juste, fausse. */
export const OptionCard: React.FC<{
  selected: boolean;
  status: AnswerStatus;
  isSolution: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}> = ({ selected, status, isSolution, onClick, className = '', children }) => {
  let tone = 'border-slate-200 bg-white hover:bg-slate-50';
  if (status !== 'idle' && isSolution) tone = 'border-emerald-400 bg-emerald-50 text-emerald-700';
  else if (status === 'wrong' && selected) tone = 'border-rose-400 bg-rose-50 text-rose-700 animate-shake';
  else if (selected) tone = 'border-sky-400 bg-sky-50 text-sky-700';

  return (
    <button
      onClick={onClick}
      disabled={status !== 'idle'}
      className={`rounded-2xl border-2 border-b-4 p-3 font-bold text-slate-700 transition active:translate-y-0.5
        cursor-pointer disabled:cursor-default ${tone} ${className}`}
    >
      {children}
    </button>
  );
};

export const SpeakerButton: React.FC<{ text: string; size?: 'sm' | 'lg'; withSlow?: boolean }> = ({
  text,
  size = 'sm',
  withSlow,
}) => (
  <div className="flex items-center gap-2">
    <button
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      title="Écouter"
      className={`rounded-2xl bg-sky-500 text-white border-b-4 border-sky-700 flex items-center justify-center
        active:translate-y-0.5 active:border-b-2 cursor-pointer hover:bg-sky-400
        ${size === 'lg' ? 'w-24 h-24' : 'w-11 h-11'}`}
    >
      <Volume2 className={size === 'lg' ? 'w-12 h-12' : 'w-5 h-5'} />
    </button>
    {withSlow && (
      <button
        onClick={(e) => {
          e.stopPropagation();
          speak(text, { slow: true });
        }}
        title="Écouter lentement"
        className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-600 border-b-4 border-sky-200 flex items-center justify-center active:translate-y-0.5 cursor-pointer"
      >
        <Snail className="w-6 h-6" />
      </button>
    )}
  </div>
);

export const ExerciseTitle: React.FC<{ children: React.ReactNode; badge?: string }> = ({ children, badge }) => (
  <div className="mb-5">
    {badge && (
      <span className="inline-block mb-2 text-[11px] font-black uppercase tracking-wider text-fuchsia-600 bg-fuchsia-100 px-2 py-0.5 rounded-lg">
        {badge}
      </span>
    )}
    <h2 className="text-2xl font-extrabold text-slate-800">{children}</h2>
  </div>
);

/** Bulle de dialogue d'un personnage */
export const SpeechBubble: React.FC<{ emoji: string; children: React.ReactNode }> = ({ emoji, children }) => (
  <div className="flex items-end gap-3 mb-6">
    <div className="text-6xl leading-none">{emoji}</div>
    <div className="relative flex-1 rounded-2xl border-2 border-slate-200 bg-white p-3 text-slate-700 font-semibold">
      <span className="absolute -left-2 bottom-4 w-3.5 h-3.5 rotate-45 bg-white border-l-2 border-b-2 border-slate-200" />
      {children}
    </div>
  </div>
);
