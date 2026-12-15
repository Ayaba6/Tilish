import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { usePlayerStore } from '../store/usePlayerStore';
import { Button } from '../components/ui';
import { APP_NAME, APP_TAGLINE, AVATARS, DAILY_GOALS } from '../config';
import { CITIES } from '../data/journey';

export const OnboardingScreen: React.FC = () => {
  const { createProfile, startPlacement } = usePlayerStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [goal, setGoal] = useState(20);

  const finish = (placement: boolean) => {
    createProfile({ name: name.trim(), avatar, dailyGoal: goal });
    if (placement) startPlacement();
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col px-5 pt-[calc(1.25rem+var(--sat))] pb-[calc(1.25rem+var(--sab))] max-w-lg mx-auto">
      {step > 0 && (
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => setStep(step - 1)} className="text-slate-400 cursor-pointer" title="Retour">
            <ArrowLeft className="w-7 h-7" />
          </button>
          <div className="flex-1 h-3 rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
        </div>
      )}

      <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex-1 flex flex-col">
        {step === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
            <div className="relative w-56 h-56">
              <div className="absolute inset-0 rounded-full bg-sky-100" />
              <motion.span
                className="absolute inset-0 flex items-center justify-center text-[8rem]"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
              >
                🌍
              </motion.span>
              <motion.span
                className="absolute text-5xl"
                animate={{ x: [0, 150, 0], y: [20, -10, 20], rotate: [10, 10, 10] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                style={{ left: 10, top: 10 }}
              >
                ✈️
              </motion.span>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 text-2xl">
                {[...new Set(CITIES.map((c) => c.flag))].map((flag) => (
                  <span key={flag}>{flag}</span>
                ))}
              </div>
            </div>
            <div>
              <h1 className="text-5xl font-black text-emerald-600 tracking-tight">{APP_NAME}</h1>
              <p className="text-lg font-bold text-slate-500 mt-2">{APP_TAGLINE}</p>
            </div>
            <p className="text-slate-500 font-semibold">
              Pars en voyage, rencontre des gens et apprends un peu d’anglais chaque jour. 5 minutes suffisent !
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-black text-slate-800">Qui part en voyage ?</h1>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 20))}
              placeholder="Ton prénom"
              className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-4 text-lg font-bold text-slate-800 outline-none focus:border-sky-400"
            />
            <div>
              <p className="font-bold text-slate-500 mb-3">Choisis ton voyageur</p>
              <div className="grid grid-cols-5 gap-2">
                {AVATARS.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAvatar(a)}
                    className={`aspect-square rounded-2xl border-2 border-b-4 text-4xl cursor-pointer
                      ${avatar === a ? 'border-sky-400 bg-sky-50' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-black text-slate-800">Quel est ton objectif quotidien ?</h1>
            <p className="font-semibold text-slate-500 -mt-2">Tu pourras le changer plus tard dans ton passeport.</p>
            {DAILY_GOALS.map((g) => (
              <button
                key={g.xp}
                onClick={() => setGoal(g.xp)}
                className={`flex items-center gap-4 rounded-2xl border-2 border-b-4 p-4 text-left cursor-pointer
                  ${goal === g.xp ? 'border-sky-400 bg-sky-50' : 'border-slate-200 hover:bg-slate-50'}`}
              >
                <span className="text-3xl">{g.emoji}</span>
                <span className="flex-1 font-black text-slate-700">{g.label}</span>
                <span className="font-bold text-slate-400">{g.detail}</span>
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-black text-slate-800">Tu connais déjà un peu l’anglais ?</h1>
            <button
              onClick={() => finish(false)}
              className="flex items-center gap-4 rounded-2xl border-2 border-b-4 border-slate-200 p-5 text-left hover:bg-slate-50 cursor-pointer"
            >
              <span className="text-5xl">🌱</span>
              <span>
                <span className="block font-black text-lg text-slate-700">Je débute</span>
                <span className="font-semibold text-slate-400">Commencer le voyage à Londres</span>
              </span>
            </button>
            <button
              onClick={() => finish(true)}
              className="flex items-center gap-4 rounded-2xl border-2 border-b-4 border-slate-200 p-5 text-left hover:bg-slate-50 cursor-pointer"
            >
              <span className="text-5xl">🧭</span>
              <span>
                <span className="block font-black text-lg text-slate-700">J’ai déjà des bases</span>
                <span className="font-semibold text-slate-400">Faire un test rapide pour trouver mon niveau</span>
              </span>
            </button>
          </div>
        )}
      </motion.div>

      {step < 3 && (
        <Button full className="mt-6" disabled={step === 1 && !name.trim()} onClick={() => setStep(step + 1)}>
          {step === 0 ? 'Commencer l’aventure' : 'Continuer'}
        </Button>
      )}
    </div>
  );
};
