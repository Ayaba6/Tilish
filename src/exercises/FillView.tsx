import React from 'react';
import type { FillExercise } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle, OptionCard } from '../components/ui';

/** Phrase à trous : choisir le mot qui manque */
export const FillView: React.FC<ExerciseProps<FillExercise>> = ({ ex, value, onChange, status }) => {
  const blankTone =
    status === 'correct'
      ? 'border-emerald-400 text-emerald-600'
      : status === 'wrong'
        ? 'border-rose-400 text-rose-600'
        : value
          ? 'border-sky-400 text-sky-600'
          : 'border-slate-300 text-transparent';

  return (
    <div>
      <ExerciseTitle>Complète la phrase</ExerciseTitle>
      <div className="rounded-2xl border-2 border-slate-200 p-5 mb-3 text-2xl font-bold text-slate-800 leading-relaxed">
        {ex.before}{' '}
        <span className={`inline-block min-w-20 border-b-4 px-1 text-center ${blankTone}`}>
          {value ?? '____'}
        </span>
        {ex.after}
      </div>
      <p className="text-slate-500 font-semibold mb-8">« {ex.sentence.fr} »</p>

      <div className="grid grid-cols-2 gap-3">
        {ex.options.map((opt) => (
          <OptionCard
            key={opt}
            selected={value === opt}
            isSolution={opt === ex.blank}
            status={status}
            onClick={() => onChange(opt)}
          >
            {opt}
          </OptionCard>
        ))}
      </div>
    </div>
  );
};
