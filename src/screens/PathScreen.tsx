import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import type { PathNode } from '../types';
import { CITIES, PATH } from '../data/journey';
import { usePlayerStore, currentNodeIndex, nextHeartInMs } from '../store/usePlayerStore';
import { Button } from '../components/ui';
import { formatDuration } from '../engine/dates';
import { XP } from '../config';
import { ads } from '../ads/ads';
import { useUiStore } from '../store/useUiStore';
import { PlaneIcon } from './FlightScreen';

// Décalage horizontal des nœuds pour dessiner un chemin qui serpente
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56];

export const PathScreen: React.FC = () => {
  const { completed, hearts, startNode, startReview, setTab, restoreHeart } = usePlayerStore();
  const current = currentNodeIndex(completed);
  const [selected, setSelected] = useState<PathNode | null>(null);
  const currentRef = useRef<HTMLDivElement>(null);
  const openCarnet = useUiStore((s) => s.openCarnet);

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div className="pb-[calc(8rem+var(--sab))]" onClick={() => setSelected(null)}>
      {CITIES.map((city, ci) => {
        const nodes = PATH.filter((n) => n.city.id === city.id);
        const reached = nodes[0].index <= current;
        return (
          <section key={city.id} className="mb-4">
            {/* Bannière de la ville */}
            <div
              className="sticky top-[calc(3.5rem+var(--sat))] z-10 mx-4 mt-4 rounded-2xl p-4 text-white border-b-4 shadow-sm"
              style={{
                background: reached ? city.color : '#cbd5e1',
                borderColor: reached ? city.colorDark : '#94a3b8',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-4xl">{city.flag}</span>
                <div className="flex-1">
                  <div className="text-xs font-black uppercase opacity-80">
                    Étape {ci + 1} · Niveau {city.cefr}
                  </div>
                  <div className="text-xl font-black">{city.name}</div>
                </div>
                {reached && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openCarnet(city.id);
                    }}
                    className="shrink-0 rounded-xl bg-white/20 border-2 border-white/40 px-2.5 py-1.5 text-xs font-black cursor-pointer active:scale-95"
                  >
                    📔 Carnet
                  </button>
                )}
              </div>
              <p className="text-sm font-semibold opacity-90 mt-1">{city.intro}</p>
            </div>

            {/* Nœuds */}
            <div className="flex flex-col items-center gap-5 pt-16 pb-4">
              {nodes.map((node) => {
                const state = completed[node.id] ? 'done' : node.index === current ? 'current' : node.index < current ? 'done' : 'locked';
                const isBoss = node.type === 'boss';
                return (
                  <div
                    key={node.id}
                    ref={state === 'current' ? currentRef : undefined}
                    className="relative"
                    style={{ transform: `translateX(${OFFSETS[node.indexInCity % OFFSETS.length]}px)` }}
                  >
                    {state === 'current' && (
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ repeat: Infinity, duration: 1.4 }}
                        className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white border-2 border-slate-200 rounded-xl px-3 py-1.5 text-sm font-black uppercase z-10"
                        style={{ color: city.color }}
                      >
                        {current === 0 ? 'Commencer' : 'Continuer'}
                        <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 rotate-45 bg-white border-r-2 border-b-2 border-slate-200" />
                      </motion.div>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(state === 'locked' ? null : node);
                      }}
                      disabled={state === 'locked'}
                      className={`relative flex items-center justify-center transition active:translate-y-1 cursor-pointer disabled:cursor-not-allowed
                        ${isBoss ? 'w-24 h-24 rounded-[2rem]' : 'w-20 h-20 rounded-full'}
                        ${state === 'current' ? 'ring-8 ring-offset-0' : ''}`}
                      style={{
                        background: state === 'locked' ? '#e5e7eb' : state === 'done' ? city.color : city.color,
                        boxShadow: `0 7px 0 ${state === 'locked' ? '#cbd5e1' : city.colorDark}`,
                        ['--tw-ring-color' as string]: `${city.color}33`,
                      }}
                      title={node.lesson?.title ?? node.boss?.situation}
                    >
                      {state === 'locked' ? (
                        isBoss ? (
                          <span className="text-5xl grayscale opacity-40">{node.boss!.emoji}</span>
                        ) : (
                          <Lock className="w-8 h-8 text-slate-400" />
                        )
                      ) : state === 'done' && !isBoss ? (
                        <Check className="w-10 h-10 text-white" strokeWidth={4} />
                      ) : (
                        <span className={isBoss ? 'text-5xl' : 'text-4xl'}>{node.lesson?.emoji ?? node.boss!.emoji}</span>
                      )}
                      {isBoss && state === 'done' && (
                        <span className="absolute -bottom-2 -right-2 bg-white rounded-full w-9 h-9 flex items-center justify-center text-xl border-2" style={{ borderColor: city.color }}>
                          {city.flag}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {ci < CITIES.length - 1 && (
              <div className="mx-8 py-2">
                <div className="relative h-8 border-b-2 border-dashed border-slate-300 overflow-hidden">
                  <motion.div
                    className="absolute bottom-[-10px]"
                    initial={{ left: '-12%' }}
                    animate={{ left: '104%' }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear', delay: ci * 0.7 }}
                  >
                    <PlaneIcon className="w-7 h-7 -rotate-6" color={reached ? city.color : '#cbd5e1'} />
                  </motion.div>
                </div>
                <div className="text-center text-slate-400 font-black text-sm pt-1.5">
                  Vol vers {CITIES[ci + 1].flag} {CITIES[ci + 1].name}
                </div>
              </div>
            )}
          </section>
        );
      })}

      <div className="text-center text-slate-400 font-bold px-8 py-6">
        🌍 D’autres destinations arrivent bientôt…
      </div>

      {/* Fiche de la leçon sélectionnée */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-[calc(6rem+var(--sab))] inset-x-4 z-30 max-w-md mx-auto rounded-3xl p-5 text-white shadow-2xl border-b-4"
            style={{ background: selected.city.color, borderColor: selected.city.colorDark }}
          >
            <div className="text-xs font-black uppercase opacity-80">
              {selected.city.flag} {selected.city.name} ·{' '}
              {selected.type === 'boss' ? 'Défi de la ville' : `Leçon ${selected.indexInCity + 1}/${selected.city.lessons.length}`}
            </div>
            <div className="text-2xl font-black mb-4">{selected.lesson?.title ?? selected.boss!.situation}</div>
            {hearts <= 0 ? (
              <>
                <p className="font-bold mb-3">
                  💔 Plus de vies. Prochaine vie dans {formatDuration(nextHeartInMs(usePlayerStore.getState()))}.
                </p>
                <div className="flex flex-col gap-2">
                  {ads.available() && (
                    <Button
                      full
                      variant="gold"
                      onClick={async () => {
                        if (await ads.showRewarded('heart')) restoreHeart();
                      }}
                    >
                      ▶️ Regarder une pub · +1 ❤️
                    </Button>
                  )}
                  <Button full variant="secondary" onClick={() => (startReview() ? null : setTab('practice'))}>
                    Réviser pour gagner une vie
                  </Button>
                </div>
              </>
            ) : (
              <Button full variant="secondary" onClick={() => startNode(selected.id)}>
                {completed[selected.id] ? 'Rejouer' : 'Commencer'} · +{selected.type === 'boss' ? XP.boss : XP.lesson} XP
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
