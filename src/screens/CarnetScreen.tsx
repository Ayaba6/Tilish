import React from 'react';
import { motion } from 'framer-motion';
import { X, Volume2 } from 'lucide-react';
import { CITIES } from '../data/journey';
import { CARNETS, type CarnetItem } from '../data/carnets';
import { useUiStore } from '../store/useUiStore';
import { speak } from '../utils/speech';

/** Carnet de voyage d'une ville : histoire, sites, infos pratiques, cuisine, savoir-vivre. */
export const CarnetScreen: React.FC<{ cityId: string }> = ({ cityId }) => {
  const close = useUiStore((s) => s.openCarnet);
  const city = CITIES.find((c) => c.id === cityId);
  const carnet = CARNETS[cityId];
  if (!city || !carnet) return null;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      className="fixed inset-0 z-50 bg-slate-50 overflow-y-auto"
    >
      {/* En-tête aux couleurs de la ville */}
      <header
        className="relative px-5 pt-[calc(1rem+var(--sat))] pb-6 text-white border-b-4"
        style={{ background: city.color, borderColor: city.colorDark }}
      >
        <button
          onClick={() => close(null)}
          aria-label="Fermer le carnet"
          className="absolute right-3 top-[calc(0.75rem+var(--sat))] w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="max-w-lg mx-auto">
          <div className="text-xs font-black uppercase tracking-widest opacity-80">📔 Carnet de voyage</div>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-5xl">{city.flag}</span>
            <div>
              <h1 className="text-3xl font-black leading-tight">{city.name}</h1>
              <div className="font-extrabold opacity-90">{carnet.country}</div>
            </div>
          </div>
          <p className="mt-3 font-semibold opacity-95">{carnet.tagline}</p>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-5 pb-[calc(2rem+var(--sab))] flex flex-col gap-5">
        <Section emoji="📜" title="Un peu d’histoire">
          <ol className="relative border-l-4 ml-2 flex flex-col gap-3" style={{ borderColor: city.color + '55' }}>
            {carnet.history.map((h, i) => (
              <li key={i} className="pl-4 relative">
                <span
                  className="absolute -left-[11px] top-1 w-[18px] h-[18px] rounded-full border-4 border-white"
                  style={{ background: city.color }}
                />
                <p className="font-semibold text-slate-700">{h}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section emoji="📍" title="À ne pas manquer">
          <Items items={carnet.sites} />
        </Section>

        <Section emoji="🧳" title="Infos pratiques">
          <Items items={carnet.practical} />
        </Section>

        <Section emoji="🍽️" title="À goûter">
          <Items items={carnet.food} />
        </Section>

        <Section emoji="🤝" title="Savoir-vivre">
          <ul className="flex flex-col gap-2">
            {carnet.etiquette.map((e) => (
              <li key={e} className="flex gap-2 font-semibold text-slate-700">
                <span style={{ color: city.color }}>✔</span>
                {e}
              </li>
            ))}
          </ul>
        </Section>

        <Section emoji="💬" title="Parler comme un local">
          <div className="flex flex-col divide-y-2 divide-slate-100 -mx-1">
            {carnet.slang.map((s) => (
              <button
                key={s.en}
                onClick={() => speak(s.en, { lang: city.accent })}
                className="flex items-center gap-3 px-1 py-2.5 text-left cursor-pointer rounded-xl hover:bg-sky-50 active:bg-sky-100"
              >
                <div className="flex-1">
                  <div className="font-extrabold text-slate-800">{s.en}</div>
                  <div className="text-sm font-semibold text-slate-500">{s.fr}</div>
                </div>
                <Volume2 className="w-5 h-5 text-sky-500 shrink-0" />
              </button>
            ))}
          </div>
        </Section>

        <Section emoji="💡" title="Le savais-tu ?">
          <ul className="flex flex-col gap-2">
            {carnet.facts.map((f) => (
              <li key={f} className="rounded-xl bg-amber-50 border-2 border-amber-100 p-3 font-semibold text-amber-900">
                {f}
              </li>
            ))}
          </ul>
        </Section>

        <p className="text-center text-xs font-semibold text-slate-400 px-4">
          Prix, règles d’entrée et horaires peuvent changer : vérifie avant de partir.
        </p>
      </div>
    </motion.div>
  );
};

const Section: React.FC<{ emoji: string; title: string; children: React.ReactNode }> = ({ emoji, title, children }) => (
  <section className="rounded-2xl bg-white border-2 border-slate-200 p-4">
    <h2 className="text-lg font-black text-slate-800 mb-3">
      {emoji} {title}
    </h2>
    {children}
  </section>
);

const Items: React.FC<{ items: CarnetItem[] }> = ({ items }) => (
  <ul className="flex flex-col gap-3">
    {items.map((it) => (
      <li key={it.name} className="flex gap-3">
        <span className="text-2xl w-9 text-center shrink-0">{it.emoji}</span>
        <div>
          <div className="font-black text-slate-800">{it.name}</div>
          <div className="text-sm font-semibold text-slate-500">{it.desc}</div>
        </div>
      </li>
    ))}
  </ul>
);
