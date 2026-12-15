import React from 'react';
import type { TrapExercise } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle, OptionCard, SpeakerButton } from '../components/ui';

/** Les pièges des francophones : faux amis et erreurs typiques */
export const TrapView: React.FC<ExerciseProps<TrapExercise>> = ({ ex, value, onChange, status }) => {
  const t = ex.trap;
  return (
    <div>
      {t.kind === 'falsefriend' ? (
        <>
          <ExerciseTitle badge="⚠️ Faux ami">Que veut dire ce mot ?</ExerciseTitle>
          <div className="flex items-center justify-center gap-3 mb-6">
            <SpeakerButton text={t.en} size="lg" />
            <span className="text-3xl font-black text-slate-800">{t.en}</span>
          </div>
        </>
      ) : (
        <>
          <ExerciseTitle badge="⚠️ Piège de francophone">Quelle phrase est correcte ?</ExerciseTitle>
          <div className="mb-6 rounded-2xl bg-amber-50 border-2 border-amber-200 px-4 py-3 text-lg font-bold text-amber-800">
            🇫🇷 {t.fr}
          </div>
        </>
      )}

      <div className={t.kind === 'falsefriend' ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-3'}>
        {ex.options.map((option, i) => (
          <OptionCard
            key={option}
            selected={value === String(i)}
            isSolution={i === ex.answer}
            status={status}
            onClick={() => onChange(String(i))}
            className={t.kind === 'falsefriend' ? 'text-center' : 'text-left text-lg'}
          >
            {option}
          </OptionCard>
        ))}
      </div>
    </div>
  );
};
