import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = total ? Math.round((current / total) * 100) : 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-200/70 mb-1">
        <span>Progression</span>
        <span>
          {current} / {total} mots
        </span>
      </div>
      <div className="w-full h-2.5 bg-emerald-900 rounded-full overflow-hidden border border-emerald-800">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
