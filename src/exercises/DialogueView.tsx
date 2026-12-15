import React, { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';
import type { DialogueExercise } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle, OptionCard, SpeakerButton, SpeechBubble } from '../components/ui';
import { speak } from '../utils/speech';

/** Dialogue avec un personnage : choisir la bonne réponse */
export const DialogueView: React.FC<ExerciseProps<DialogueExercise>> = ({ ex, value, onChange, status }) => {
  const [showFr, setShowFr] = useState(false);

  useEffect(() => {
    speak(ex.npc);
  }, [ex.key, ex.npc]);

  return (
    <div>
      <ExerciseTitle>Réponds à {ex.character}</ExerciseTitle>
      <SpeechBubble emoji={ex.emoji}>
        <div className="flex items-start gap-2">
          <span className="flex-1 text-lg">{ex.npc}</span>
          <SpeakerButton text={ex.npc} />
        </div>
        <button
          onClick={() => setShowFr(!showFr)}
          className="mt-2 flex items-center gap-1 text-xs font-bold text-sky-500 cursor-pointer"
        >
          <Languages className="w-3.5 h-3.5" />
          {showFr ? ex.npcFr : 'Voir la traduction'}
        </button>
      </SpeechBubble>

      <div className="flex flex-col gap-3">
        {ex.replies.map((reply, i) => (
          <OptionCard
            key={reply}
            selected={value === String(i)}
            isSolution={i === ex.answer}
            status={status}
            onClick={() => onChange(String(i))}
            className="text-left text-lg"
          >
            {reply}
          </OptionCard>
        ))}
      </div>
    </div>
  );
};
