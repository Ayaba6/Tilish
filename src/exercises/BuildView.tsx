import React, { useEffect, useState } from 'react';
import type { OrderExercise, SpellExercise } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle, SpeechBubble } from '../components/ui';
import { sfx } from '../utils/sfx';
import { usePlayerStore } from '../store/usePlayerStore';

/**
 * Construire une réponse pièce par pièce :
 * - spell : épeler un mot avec des lettres mélangées
 * - order : remettre les mots d'une phrase dans l'ordre
 */
export const BuildView: React.FC<ExerciseProps<SpellExercise | OrderExercise>> = ({ ex, onChange, status }) => {
  const isSpell = ex.kind === 'spell';
  const pieces = isSpell ? ex.letters : ex.tokens;
  const [used, setUsed] = useState<number[]>([]);
  const avatar = usePlayerStore((st) => st.profile?.avatar ?? '🧳');

  const toggle = (i: number) =>
    setUsed((prev) => (prev.includes(i) ? prev.filter((u) => u !== i) : [...prev, i]));

  useEffect(() => {
    onChange(used.length ? used.map((n) => pieces[n]).join(isSpell ? '' : ' ') : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [used]);

  const locked = status !== 'idle';
  const answerTone =
    status === 'correct' ? 'border-emerald-300 bg-emerald-50' : status === 'wrong' ? 'border-rose-300 bg-rose-50' : 'border-slate-200';

  const chip = (i: number, inAnswer: boolean) => (
    <button
      key={`${inAnswer ? 'a' : 'b'}-${i}`}
      disabled={locked}
      onClick={() => {
        sfx.tap();
        toggle(i);
      }}
      className={`rounded-xl border-2 border-b-4 border-slate-200 bg-white font-bold text-slate-700
        active:translate-y-0.5 cursor-pointer disabled:cursor-default
        ${isSpell ? 'w-11 h-12 text-xl uppercase' : 'px-3 py-2 text-base'}`}
    >
      {pieces[i]}
    </button>
  );

  return (
    <div>
      {isSpell ? (
        <>
          <ExerciseTitle>Écris ce mot en anglais</ExerciseTitle>
          <div className="flex flex-col items-center gap-2 mb-6">
            <span className="text-6xl">{ex.word.emoji}</span>
            <span className="text-xl font-bold text-slate-500">« {ex.word.fr} »</span>
          </div>
        </>
      ) : (
        <>
          <ExerciseTitle>Traduis cette phrase</ExerciseTitle>
          <SpeechBubble emoji={avatar}>{ex.sentence.fr}</SpeechBubble>
        </>
      )}

      {/* Zone de réponse */}
      <div
        className={`min-h-16 rounded-2xl border-2 border-dashed p-2.5 mb-6 flex flex-wrap gap-2 items-center
          ${isSpell ? 'justify-center' : ''} ${answerTone}`}
      >
        {used.map((i) => chip(i, true))}
      </div>

      {/* Banque de pièces */}
      <div className="flex flex-wrap gap-2 justify-center">
        {pieces.map((_, i) =>
          used.includes(i) ? (
            <span
              key={`ph-${i}`}
              className={`rounded-xl bg-slate-200 ${isSpell ? 'w-11 h-12' : 'h-11 px-3'}`}
            >
              {!isSpell && <span className="invisible">{pieces[i]}</span>}
            </span>
          ) : (
            chip(i, false)
          ),
        )}
      </div>
    </div>
  );
};
