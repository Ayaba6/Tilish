import React, { useEffect } from 'react';
import type { ChooseExercise, ListenExercise } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle, OptionCard, SpeakerButton } from '../components/ui';
import { speak } from '../utils/speech';

/** Choix multiple : traduire un mot, ou retrouver ce qu'on entend. */
export const ChooseView: React.FC<ExerciseProps<ChooseExercise | ListenExercise>> = ({
  ex, value, onChange, status,
}) => {
  const isListen = ex.kind === 'listen';
  const enToFr = ex.kind === 'choose' && ex.direction === 'en-fr';

  useEffect(() => {
    if (isListen || enToFr) speak(ex.word.en);
  }, [ex.key, isListen, enToFr, ex.word.en]);

  const title = isListen
    ? 'Qu’entends-tu ?'
    : enToFr
      ? 'Que veut dire ce mot ?'
      : 'Comment dit-on en anglais ?';

  return (
    <div>
      <ExerciseTitle badge={ex.kind === 'choose' && ex.isNew ? 'Nouveau mot' : undefined}>{title}</ExerciseTitle>

      <div className="flex flex-col items-center gap-3 mb-8">
        {isListen ? (
          <SpeakerButton text={ex.word.en} size="lg" withSlow />
        ) : enToFr ? (
          <div className="flex items-center gap-4">
            {ex.kind === 'choose' && ex.isNew && <span className="text-6xl">{ex.word.emoji}</span>}
            <div className="flex items-center gap-3">
              <SpeakerButton text={ex.word.en} />
              <span className="text-3xl font-black text-slate-800">{ex.word.en}</span>
            </div>
          </div>
        ) : (
          <span className="text-3xl font-black text-slate-800">« {ex.word.fr} »</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {ex.options.map((opt) => (
          <OptionCard
            key={opt.id}
            selected={value === opt.id}
            isSolution={opt.id === ex.word.id}
            status={status}
            onClick={() => {
              if (!isListen && !enToFr) speak(opt.en);
              onChange(opt.id);
            }}
            className={isListen ? 'py-6' : 'py-5'}
          >
            {isListen ? (
              <span className="text-5xl">{opt.emoji}</span>
            ) : (
              <span className="text-lg">{enToFr ? opt.fr : opt.en}</span>
            )}
          </OptionCard>
        ))}
      </div>
    </div>
  );
};
