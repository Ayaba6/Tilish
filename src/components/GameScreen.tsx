import React from 'react';
import { ArrowLeft, RotateCcw, Lightbulb, Shuffle } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { MODE_INSTRUCTIONS, MODE_TILE_TYPES } from '../types/game';
import { TileCard } from './TileCard';
import { ProgressBar } from './ProgressBar';
import { GameOverModal } from './GameOverModal';

const RoundButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  badge?: number;
  big?: boolean;
  label: string;
  children: React.ReactNode;
}> = ({ onClick, disabled, badge, big, label, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    title={label}
    className={`relative flex items-center justify-center rounded-full bg-gradient-to-b from-amber-600 to-amber-800
      border-2 border-amber-400 shadow-lg active:scale-95 disabled:opacity-40 disabled:active:scale-100 cursor-pointer
      ${big ? 'w-16 h-16' : 'w-14 h-14'}`}
  >
    {children}
    {badge !== undefined && (
      <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-white">
        {badge}
      </span>
    )}
  </button>
);

export const GameScreen: React.FC = () => {
  const {
    level, words, tiles, selectedTiles, score, mistakes, hintsLeft, shufflesLeft,
    isCompleted, earnedStars, selectTile, undoLastMove, showHint, shuffleTiles,
    backToMap, restartLevel, nextLevel,
  } = useGameStore();

  if (!level) return null;
  const rackSize = MODE_TILE_TYPES[level.mode].length;
  const tilesPerWord = rackSize;
  const matchedWords = tiles.filter((t) => t.isMatched).length / tilesPerWord;

  return (
    <div className="min-h-screen bg-emerald-950 text-slate-100 flex flex-col p-4 max-w-md mx-auto gap-3">
      {/* En-tête */}
      <header className="flex items-center gap-3">
        <button
          onClick={backToMap}
          className="w-10 h-10 rounded-xl bg-emerald-900 border border-emerald-700 flex items-center justify-center cursor-pointer active:scale-95"
          title="Retour aux niveaux"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] uppercase tracking-wider text-emerald-300/70 font-bold">
            {level.id ? `Niveau ${level.id}` : 'Mode révision'}
          </div>
          <div className="font-black truncate">
            {level.emoji} {level.title}
          </div>
        </div>
        <div className="text-right">
          <div className="font-black text-amber-400">{score} pts</div>
          <div className="text-[11px] text-rose-300/80">{mistakes} erreur(s)</div>
        </div>
      </header>

      <ProgressBar current={matchedWords} total={words.length} />

      {/* Rack */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="bg-amber-950/80 border-2 border-amber-800/80 rounded-2xl p-2 shadow-inner flex items-center justify-center gap-2">
          {selectedTiles.map((tile) => (
            <TileCard key={tile.id} tile={tile} isMini />
          ))}
          {Array.from({ length: rackSize - selectedTiles.length }).map((_, i) => (
            <div key={i} className="w-12 h-16 rounded-xl border-2 border-dashed border-amber-700/40 bg-amber-900/20" />
          ))}
        </div>
        <p className="text-xs text-emerald-200/70 text-center">{MODE_INSTRUCTIONS[level.mode]}</p>
      </div>

      {/* Plateau */}
      <main className="flex-1 flex items-center">
        <div className="grid grid-cols-4 gap-2 w-full">
          {tiles.map((tile) => (
            <TileCard key={tile.id} tile={tile} onSelect={selectTile} />
          ))}
        </div>
      </main>

      {/* Boutons */}
      <footer className="flex items-center justify-around pb-2">
        <RoundButton onClick={shuffleTiles} disabled={shufflesLeft === 0} badge={shufflesLeft} label="Mélanger">
          <Shuffle className="w-6 h-6 text-amber-100" />
        </RoundButton>
        <RoundButton onClick={showHint} disabled={hintsLeft === 0} badge={hintsLeft} big label="Indice">
          <Lightbulb className="w-7 h-7 text-amber-100" />
        </RoundButton>
        <RoundButton onClick={undoLastMove} disabled={selectedTiles.length === 0} label="Annuler">
          <RotateCcw className="w-6 h-6 text-amber-100" />
        </RoundButton>
      </footer>

      <GameOverModal
        isOpen={isCompleted}
        score={score}
        stars={earnedStars}
        mistakes={mistakes}
        words={words}
        isReview={level.id === 0}
        onRestart={restartLevel}
        onNext={nextLevel}
        onMap={backToMap}
      />
    </div>
  );
};
