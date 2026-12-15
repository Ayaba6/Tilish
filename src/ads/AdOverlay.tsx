import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useAdStore, type AdKind } from './ads';

const DURATION = { rewarded: 5, interstitial: 3 };

/** Pub simulée en plein écran (remplacée par AdMob dans l'appli). */
export const AdOverlay: React.FC = () => {
  const request = useAdStore((s) => s.request);
  if (!request) return null;
  return <AdView key={request.placement + request.kind} kind={request.kind} />;
};

const AdView: React.FC<{ kind: AdKind }> = ({ kind }) => {
  const request = useAdStore((s) => s.request)!;
  const [left, setLeft] = useState(DURATION[kind]);

  useEffect(() => {
    const id = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const close = () => {
    const completed = left === 0;
    useAdStore.setState({ request: null });
    request.resolve(completed);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 text-white flex flex-col pt-[var(--sat)] pb-[var(--sab)]">
      <div className="flex items-center justify-between p-4">
        <span className="text-xs font-black uppercase tracking-widest bg-white/10 px-2 py-1 rounded-lg">
          Publicité · simulation
        </span>
        {left === 0 || request.kind === 'interstitial' ? (
          <button
            onClick={close}
            className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center cursor-pointer hover:bg-white/25"
            title={left === 0 ? 'Fermer' : 'Passer'}
          >
            {left === 0 ? <X className="w-5 h-5" /> : <span className="text-sm font-black">{left}</span>}
          </button>
        ) : (
          <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center font-black">{left}</span>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-8">
        <motion.div animate={{ rotate: [0, 8, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-8xl">
          📢
        </motion.div>
        <h2 className="text-2xl font-black">Votre publicité ici</h2>
        <p className="text-slate-400 font-semibold">
          Dans l’appli, une vraie pub Google AdMob s’affichera à cet endroit.
        </p>
        {request.kind === 'rewarded' && (
          <p className="text-amber-300 font-black">
            {left > 0 ? `Récompense dans ${left} s…` : '🎁 Récompense débloquée ! Ferme la pub.'}
          </p>
        )}
      </div>

      <div className="h-1.5 bg-white/10">
        <div
          className="h-full bg-amber-400 transition-all duration-1000 ease-linear"
          style={{ width: `${100 - (left / DURATION[request.kind]) * 100}%` }}
        />
      </div>
    </div>
  );
};
