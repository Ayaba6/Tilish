import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CITIES } from '../data/journey';
import { CARNETS } from '../data/carnets';
import { useUiStore } from '../store/useUiStore';
import { Button } from '../components/ui';
import { sfx } from '../utils/sfx';

const FLIGHT_MS = 3600;
// Trajet de l'avion dans une zone de 320 × 200 px
const ROUTE = 'M 30 160 Q 160 -30 290 160';

/** Un avion vu de dessus, le nez vers la droite. */
export const PlaneIcon: React.FC<{ className?: string; color?: string }> = ({ className, color = '#fff' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden>
    <path d="M6 29h38c10 0 16 1.5 16 3s-6 3-16 3H6z" fill={color} />
    <path d="M28 29.5 17 6h7l18 23.5zM28 34.5 17 58h7l18-23.5z" fill={color} />
    <path d="M9 29.5 3 18h5l9 11.5zM9 34.5 3 46h5l9-11.5z" fill={color} />
    <circle cx="52" cy="32" r="1.6" fill="#0f172a" opacity=".35" />
  </svg>
);

/** Vol animé d'une ville à la suivante, puis l'arrivée avec le carnet de voyage. */
export const FlightScreen: React.FC<{ from: string; to: string }> = ({ from, to }) => {
  const endFlight = useUiStore((s) => s.endFlight);
  const openCarnet = useUiStore((s) => s.openCarnet);
  const [landed, setLanded] = useState(false);
  const origin = CITIES.find((c) => c.id === from)!;
  const dest = CITIES.find((c) => c.id === to)!;
  const carnet = CARNETS[dest.id];

  useEffect(() => {
    const t = setTimeout(() => {
      setLanded(true);
      sfx.complete();
    }, FLIGHT_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-40 flex flex-col overflow-hidden text-white"
      style={{ background: 'linear-gradient(180deg, #0ea5e9 0%, #38bdf8 45%, #bae6fd 100%)' }}
    >
      {/* Nuages qui défilent */}
      {[
        { top: '12%', size: 'text-6xl', d: 9, delay: 0 },
        { top: '30%', size: 'text-4xl', d: 6, delay: 1.5 },
        { top: '62%', size: 'text-7xl', d: 11, delay: 0.5 },
        { top: '80%', size: 'text-5xl', d: 7, delay: 3 },
      ].map((c, i) => (
        <motion.div
          key={i}
          className={`absolute ${c.size} opacity-80`}
          style={{ top: c.top }}
          initial={{ x: '110vw' }}
          animate={{ x: '-30vw' }}
          transition={{ duration: c.d, delay: c.delay, repeat: Infinity, ease: 'linear' }}
        >
          ☁️
        </motion.div>
      ))}

      <div className="relative flex-1 flex flex-col items-center justify-center gap-6 px-6 pt-[var(--sat)] pb-[calc(1.5rem+var(--sab))]">
        <AnimatePresence mode="wait">
          {!landed ? (
            <motion.div key="flying" exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center gap-2 text-center">
              <div className="text-sm font-black uppercase tracking-widest opacity-90">Vol en cours</div>
              <div className="text-3xl font-black drop-shadow">
                {origin.flag} → {dest.flag}
              </div>
              <div className="font-extrabold opacity-90">
                {origin.name} → {dest.name}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="landed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div className="text-sm font-black uppercase tracking-widest opacity-90">Atterrissage réussi</div>
              <div className="text-3xl font-black drop-shadow">Bienvenue à {dest.name} !</div>
              <div className="font-extrabold opacity-95 max-w-xs">{carnet?.tagline}</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* La carte du vol */}
        <div className="relative w-[320px] h-[200px]">
          <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full overflow-visible">
            <path d={ROUTE} fill="none" stroke="white" strokeOpacity=".35" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
            <motion.path
              d={ROUTE}
              fill="none"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: FLIGHT_MS / 1000, ease: 'easeInOut' }}
            />
          </svg>
          <CityPin x={30} name={origin.name} flag={origin.flag} />
          <CityPin x={290} name={dest.name} flag={dest.flag} highlight={landed} />
          <motion.div
            className="absolute left-0 top-0 w-14 h-14 drop-shadow-lg"
            style={{ offsetPath: `path('${ROUTE}')`, offsetRotate: 'auto', offsetAnchor: 'center' }}
            initial={{ offsetDistance: '0%' }}
            animate={
              landed
                ? { offsetDistance: '100%', scale: 0.4, opacity: 0 }
                : { offsetDistance: '100%', scale: [0.7, 1.25, 0.7] }
            }
            transition={{ duration: landed ? 0.4 : FLIGHT_MS / 1000, ease: 'easeInOut' }}
          >
            <PlaneIcon className="w-14 h-14" />
          </motion.div>
        </div>

        <div className="w-full max-w-sm flex flex-col gap-3 min-h-[7.5rem] justify-end">
          {landed ? (
            <>
              <Button
                full
                variant="gold"
                onClick={() => {
                  endFlight();
                  openCarnet(dest.id);
                }}
              >
                📔 Ouvrir le carnet de voyage
              </Button>
              <Button full variant="secondary" onClick={endFlight}>
                Continuer
              </Button>
            </>
          ) : (
            <button onClick={() => setLanded(true)} className="font-black opacity-80 py-3 cursor-pointer">
              Passer ⏭
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const CityPin: React.FC<{ x: number; name: string; flag: string; highlight?: boolean }> = ({ x, name, flag, highlight }) => (
  <motion.div
    className="absolute top-[160px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
    style={{ left: x }}
    animate={highlight ? { scale: [1, 1.3, 1] } : {}}
    transition={{ duration: 0.6 }}
  >
    <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-2xl">{flag}</div>
    <div className="mt-1 text-xs font-black bg-white/25 rounded-full px-2 py-0.5 whitespace-nowrap">{name}</div>
  </motion.div>
);
