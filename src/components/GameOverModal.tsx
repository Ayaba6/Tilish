import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Volume2, Star, RotateCcw, ArrowRight, Map } from 'lucide-react';
import type { Word } from '../types/game';
import { speakWord } from '../utils/speech';

interface GameOverModalProps {
  isOpen: boolean;
  score: number;
  stars: number;
  mistakes: number;
  words: Word[];
  isReview: boolean;
  onRestart: () => void;
  onNext: () => void;
  onMap: () => void;
}

const MESSAGES = ['', 'Bien joué !', 'Très bien !', 'Parfait !'];

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen, score, stars, mistakes, words, isReview, onRestart, onNext, onMap,
}) => {
  useEffect(() => {
    if (isOpen) confetti({ particleCount: 60 + stars * 40, spread: 80, origin: { y: 0.4 } });
  }, [isOpen, stars]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-emerald-950 border border-emerald-700 rounded-3xl p-6 shadow-2xl flex flex-col gap-5 max-h-[90vh]"
          >
            <div className="text-center flex flex-col items-center gap-2">
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2 + i * 0.15, type: 'spring' }}
                  >
                    <Star
                      className={`w-10 h-10 ${i <= stars ? 'text-amber-300 fill-amber-300' : 'text-emerald-800 fill-emerald-900'}`}
                    />
                  </motion.div>
                ))}
              </div>
              <h2 className="text-2xl font-black text-white">{MESSAGES[stars]}</h2>
              <p className="text-emerald-200/70 text-sm">
                <span className="text-amber-400 font-bold">{score} pts</span> · {mistakes} erreur(s)
              </p>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300/70">Mots appris</p>
              {words.map((word) => (
                <div
                  key={word.id}
                  className="flex items-center gap-3 p-2.5 bg-emerald-900/60 border border-emerald-800 rounded-2xl"
                >
                  <span className="text-2xl w-10 text-center">{word.emoji}</span>
                  <div className="flex-1">
                    <div className="text-white font-bold">{word.english}</div>
                    <div className="text-emerald-200/60 text-xs">{word.french}</div>
                  </div>
                  <button
                    onClick={() => speakWord(word.english)}
                    className="p-2 bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-amber-950 rounded-xl transition active:scale-95 cursor-pointer"
                    title="Écouter la prononciation"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onMap}
                title="Carte des niveaux"
                className="p-3.5 bg-emerald-900 hover:bg-emerald-800 rounded-2xl border border-emerald-700 transition active:scale-95 cursor-pointer"
              >
                <Map className="w-5 h-5" />
              </button>
              <button
                onClick={onRestart}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-emerald-900 hover:bg-emerald-800 font-bold rounded-2xl border border-emerald-700 transition active:scale-95 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Rejouer
              </button>
              {!isReview && (
                <button
                  onClick={onNext}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-amber-500 hover:bg-amber-400 text-amber-950 font-black rounded-2xl shadow-lg transition active:scale-95 cursor-pointer"
                >
                  Suivant
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
