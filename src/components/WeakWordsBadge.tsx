import React from 'react';
import { Brain } from 'lucide-react';

interface WeakWordsBadgeProps {
  weakWordsCount: number;
  onReview: () => void;
}

export const WeakWordsBadge: React.FC<WeakWordsBadgeProps> = ({ weakWordsCount, onReview }) => {
  if (weakWordsCount < 2) return null;

  return (
    <button
      onClick={onReview}
      className="w-full flex items-center gap-3 bg-amber-500/10 border border-amber-500/40 text-amber-300 px-4 py-3 rounded-2xl text-left active:scale-[0.98] transition cursor-pointer hover:bg-amber-500/20"
    >
      <Brain className="w-6 h-6 shrink-0" />
      <span className="flex-1 text-sm">
        <span className="font-bold block">Révision</span>
        {weakWordsCount} mot(s) à retravailler
      </span>
      <span className="text-xs font-black bg-amber-500 text-amber-950 px-2.5 py-1 rounded-lg">GO</span>
    </button>
  );
};
