import React, { useState } from 'react';
import { ChevronDown, Lock, Volume2 } from 'lucide-react';
import { GUIDE } from '../data/guide';
import { CITIES, PATH } from '../data/journey';
import { usePlayerStore, currentNodeIndex } from '../store/usePlayerStore';
import { speak } from '../utils/speech';
import { useUiStore } from '../store/useUiStore';

/** Guide de survie : phrases utiles, débloquées en arrivant dans chaque ville, utilisables hors connexion. */
export const GuideScreen: React.FC = () => {
  const completed = usePlayerStore((s) => s.completed);
  const [open, setOpen] = useState<string | null>('emergency');
  const openCarnet = useUiStore((s) => s.openCarnet);

  const current = PATH[currentNodeIndex(completed)]?.city ?? CITIES[CITIES.length - 1];
  const reached = CITIES.indexOf(current);

  return (
    <div className="px-4 pt-6 pb-[calc(8rem+var(--sab))] flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-black text-slate-800">Guide de survie</h1>
        <p className="text-sm font-semibold text-slate-500">
          Les phrases utiles pour ton voyage, à écouter même sans connexion. Une nouvelle ville = de nouvelles phrases !
        </p>
      </div>

      <div>
        <h2 className="font-black text-slate-800 mb-2">📔 Carnets de voyage</h2>
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
          {CITIES.map((c, i) => {
            const lockedCity = i > reached;
            return (
              <button
                key={c.id}
                disabled={lockedCity}
                onClick={() => openCarnet(c.id)}
                className={`shrink-0 w-24 rounded-2xl border-b-4 p-2 text-center ${lockedCity ? 'bg-slate-100 border-slate-200 text-slate-400' : 'text-white cursor-pointer active:scale-95'}`}
                style={lockedCity ? undefined : { background: c.color, borderColor: c.colorDark }}
              >
                <div className={`text-3xl ${lockedCity ? 'grayscale opacity-40' : ''}`}>{lockedCity ? '🔒' : c.flag}</div>
                <div className="text-xs font-black truncate">{c.name}</div>
              </button>
            );
          })}
        </div>
        <p className="text-xs font-semibold text-slate-400 mt-1">Histoire, sites à visiter, infos pratiques… Un nouveau carnet à chaque ville.</p>
      </div>

      <h2 className="font-black text-slate-800 -mb-2">🗣️ Phrases utiles</h2>

      {GUIDE.map((section) => {
        const city = CITIES.find((c) => c.id === section.cityId);
        const locked = !!city && CITIES.indexOf(city) > reached;
        const isOpen = open === section.id && !locked;
        const accent = city?.accent ?? current.accent;

        return (
          <div
            key={section.id}
            className={`rounded-2xl border-2 overflow-hidden ${locked ? 'border-slate-100 bg-slate-50' : 'border-slate-200 bg-white'}`}
          >
            <button
              onClick={() => !locked && setOpen(isOpen ? null : section.id)}
              className={`w-full flex items-center gap-3 p-3 text-left ${locked ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span className={`text-3xl w-10 text-center ${locked ? 'grayscale opacity-40' : ''}`}>{section.emoji}</span>
              <div className="flex-1">
                <div className={`font-black ${locked ? 'text-slate-400' : 'text-slate-800'}`}>{section.title}</div>
                <div className="text-xs font-bold text-slate-400">
                  {locked
                    ? `Débloqué en arrivant à ${city!.name} ${city!.flag}`
                    : `${section.phrases.length} phrases${city ? ` · ${city.name} ${city.flag}` : ' · toujours disponible'}`}
                </div>
              </div>
              {locked ? (
                <Lock className="w-5 h-5 text-slate-300" />
              ) : (
                <ChevronDown className={`w-5 h-5 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
              )}
            </button>

            {isOpen && (
              <div className="border-t-2 border-slate-100 divide-y-2 divide-slate-50">
                {section.phrases.map((phrase) => (
                  <button
                    key={phrase.en}
                    onClick={() => speak(phrase.en, { lang: accent })}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-left cursor-pointer hover:bg-sky-50 active:bg-sky-100"
                  >
                    <div className="flex-1">
                      <div className="font-extrabold text-slate-800">{phrase.en}</div>
                      <div className="text-sm font-semibold text-slate-500">{phrase.fr}</div>
                    </div>
                    <Volume2 className="w-5 h-5 text-sky-500 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
