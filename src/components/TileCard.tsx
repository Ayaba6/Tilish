import React from 'react';
import { motion } from 'framer-motion';
import type { Tile } from '../types/game';
import { speakWord } from '../utils/speech';

interface TileCardProps {
  tile: Tile;
  onSelect?: (id: string) => void;
  isMini?: boolean; // Affichage réduit dans le rack du haut
}

export const TileCard: React.FC<TileCardProps> = ({ tile, onSelect, isMini = false }) => {
  const handleClick = () => {
    if (tile.isMatched || isMini || tile.isSelected) return;
    if (tile.type === 'english') speakWord(tile.content);
    onSelect?.(tile.id);
  };

  if (tile.isMatched) {
    return <div className="w-full aspect-[3/4] pointer-events-none" />;
  }

  const stateClasses = tile.isError
    ? 'animate-shake !border-r-rose-400 !border-b-rose-500'
    : tile.isHint
      ? 'ring-4 ring-amber-300 animate-pulse'
      : tile.isSelected && !isMini
        ? 'opacity-30 scale-90'
        : '';

  return (
    <motion.button
      layout={!isMini}
      initial={isMini ? { scale: 0.6, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      onClick={handleClick}
      className={`
        relative rounded-xl select-none transition-[opacity,transform] duration-150 active:scale-95
        bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200
        border-t border-l border-white/80 border-r-[3px] border-r-slate-400 border-b-slate-500
        shadow-md
        ${isMini ? 'w-12 h-16 border-b-[4px] cursor-default' : 'w-full aspect-[3/4] border-b-[6px] cursor-pointer'}
        ${stateClasses}
      `}
    >
      <div
        className={`absolute inset-0.5 rounded-lg border border-slate-300/60 p-1 flex items-center justify-center
          ${tile.isError ? 'bg-rose-50' : 'bg-gradient-to-b from-white to-slate-50'}`}
      >
        {tile.type === 'image' && (
          <span className={isMini ? 'text-2xl' : 'text-3xl sm:text-4xl'}>{tile.content}</span>
        )}
        {tile.type === 'english' && (
          <span
            className={`font-black text-indigo-900 tracking-tight text-center leading-tight break-words
              ${isMini ? 'text-[9px]' : 'text-xs sm:text-sm'}`}
          >
            {tile.content}
          </span>
        )}
        {tile.type === 'french' && (
          <span
            className={`font-semibold italic text-rose-800 text-center leading-tight break-words
              ${isMini ? 'text-[9px]' : 'text-[11px] sm:text-xs'}`}
          >
            {tile.content}
          </span>
        )}
      </div>
      {!isMini && tile.type !== 'image' && (
        <span
          className={`absolute top-1 left-1.5 text-[8px] font-black uppercase
            ${tile.type === 'english' ? 'text-indigo-400' : 'text-rose-400'}`}
        >
          {tile.type === 'english' ? 'EN' : 'FR'}
        </span>
      )}
    </motion.button>
  );
};
