import React from 'react';
import { usePlayerStore, learnedWords, weakWords, nextHeartInMs, unlockedTraps } from '../store/usePlayerStore';
import { Button, SpeakerButton } from '../components/ui';
import { formatDuration } from '../engine/dates';
import { MAX_HEARTS, XP } from '../config';
import { ads } from '../ads/ads';

export const PracticeScreen: React.FC = () => {
  const s = usePlayerStore();
  const learned = learnedWords(s.completed);
  const weak = weakWords(s.completed, s.wordStats);
  const canReview = learned.length >= 3;
  const traps = unlockedTraps(s.completed);
  const canTraps = traps.length >= 4;

  return (
    <div className="px-4 pt-6 pb-[calc(8rem+var(--sab))] flex flex-col gap-5">
      <h1 className="text-2xl font-black text-slate-800">Révision</h1>

      <div className="rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white p-5 border-b-4 border-violet-800">
        <div className="text-5xl mb-2">🧠</div>
        <h2 className="text-xl font-black">Révision intelligente</h2>
        <p className="font-semibold opacity-90 mb-4">
          {canReview
            ? weak.length
              ? `${weak.length} mot(s) à renforcer. Les mots que tu rates reviennent plus souvent.`
              : 'Aucun mot fragile : on révise tes mots les plus anciens.'
            : 'Termine ta première leçon pour débloquer la révision.'}
        </p>
        <Button full variant="secondary" disabled={!canReview} onClick={s.startReview}>
          Réviser · +{XP.review} XP {s.hearts < MAX_HEARTS ? '· +1 ❤️' : ''}
        </Button>
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white p-5 border-b-4 border-orange-700">
        <div className="text-5xl mb-2">⚠️</div>
        <h2 className="text-xl font-black">Pièges des francophones</h2>
        <p className="font-semibold opacity-90 mb-4">
          {canTraps
            ? `Faux amis et erreurs typiques : « actually » ne veut pas dire « actuellement » ! ${traps.length} pièges débloqués.`
            : 'Termine ta première leçon pour débloquer les pièges.'}
        </p>
        <Button full variant="secondary" disabled={!canTraps} onClick={s.startTraps}>
          S’entraîner · +{XP.review} XP {s.hearts < MAX_HEARTS ? '· +1 ❤️' : ''}
        </Button>
      </div>

      <div className="rounded-2xl border-2 border-slate-200 p-4 flex items-center gap-3">
        <span className="text-3xl">❤️</span>
        <div className="flex-1">
          <div className="font-black text-slate-700">
            {s.hearts} / {MAX_HEARTS} vies
          </div>
          <div className="text-sm text-slate-500 font-semibold">
            {s.hearts >= MAX_HEARTS
              ? 'Tu es au maximum !'
              : `Prochaine vie dans ${formatDuration(nextHeartInMs(s))} — ou fais une révision.`}
          </div>
        </div>
        {ads.available() && s.hearts < MAX_HEARTS && (
          <Button
            variant="gold"
            className="!px-3 !py-2 normal-case"
            onClick={async () => {
              if (await ads.showRewarded('heart')) s.restoreHeart();
            }}
          >
            ▶️ +1 ❤️
          </Button>
        )}
      </div>

      {weak.length > 0 && (
        <div>
          <h3 className="font-black text-slate-700 mb-2">Mots à renforcer</h3>
          <div className="flex flex-col gap-2">
            {weak.map((w) => (
              <div key={w.id} className="flex items-center gap-3 rounded-2xl border-2 border-slate-200 p-2.5">
                <span className="text-3xl w-10 text-center">{w.emoji}</span>
                <div className="flex-1">
                  <div className="font-black text-slate-800">{w.en}</div>
                  <div className="text-sm text-slate-500 font-semibold">{w.fr}</div>
                </div>
                <SpeakerButton text={w.en} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
