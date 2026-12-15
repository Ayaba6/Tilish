import React, { useState } from 'react';
import type { MatchExercise, Word } from '../types';
import type { ExerciseProps } from './types';
import { ExerciseTitle } from '../components/ui';
import { shuffle } from '../engine/random';
import { speak } from '../utils/speech';
import { sfx } from '../utils/sfx';

/** Associer les paires anglais ↔ français */
export const MatchView: React.FC<ExerciseProps<MatchExercise>> = ({ ex, onChange }) => {
  const [left] = useState(() => shuffle(ex.words));
  const [right] = useState(() => shuffle(ex.words));
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [selRight, setSelRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<[string, string] | null>(null);

  const tryPair = (l: string | null, r: string | null) => {
    if (!l || !r) return;
    if (l === r) {
      sfx.correct();
      const next = [...matched, l];
      setMatched(next);
      if (next.length === ex.words.length) onChange('done');
    } else {
      sfx.wrong();
      setWrong([l, r]);
      setTimeout(() => setWrong(null), 500);
    }
    setSelLeft(null);
    setSelRight(null);
  };

  const card = (word: Word, side: 'left' | 'right') => {
    const isMatched = matched.includes(word.id);
    const isSelected = side === 'left' ? selLeft === word.id : selRight === word.id;
    const isWrong = wrong && (side === 'left' ? wrong[0] : wrong[1]) === word.id;
    const tone = isMatched
      ? 'border-slate-100 bg-slate-50 text-slate-300'
      : isWrong
        ? 'border-rose-400 bg-rose-50 text-rose-600 animate-shake'
        : isSelected
          ? 'border-sky-400 bg-sky-50 text-sky-700'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
    return (
      <button
        key={`${side}-${word.id}`}
        disabled={isMatched}
        onClick={() => {
          if (side === 'left') {
            speak(word.en);
            setSelLeft(word.id);
            tryPair(word.id, selRight);
          } else {
            setSelRight(word.id);
            tryPair(selLeft, word.id);
          }
        }}
        className={`w-full rounded-2xl border-2 border-b-4 py-3.5 px-2 font-bold transition cursor-pointer
          active:translate-y-0.5 disabled:cursor-default ${tone}`}
      >
        {side === 'left' ? word.en : word.fr}
      </button>
    );
  };

  return (
    <div>
      <ExerciseTitle>Associe les paires</ExerciseTitle>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-3">{left.map((w) => card(w, 'left'))}</div>
        <div className="flex flex-col gap-3">{right.map((w) => card(w, 'right'))}</div>
      </div>
    </div>
  );
};
