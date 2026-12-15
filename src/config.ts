export const APP_NAME = 'Tilish';
export const APP_TAGLINE = 'Apprends l’anglais en voyageant autour du monde';

export const MAX_HEARTS = 5;
export const HEART_REFILL_MS = 30 * 60 * 1000; // une vie toutes les 30 minutes

export const XP = {
  lesson: 10,
  boss: 20,
  review: 5,
  perfectBonus: 5,
};

export const DAILY_GOALS = [
  { xp: 10, label: 'Détente', detail: '5 min par jour', emoji: '🌴' },
  { xp: 20, label: 'Normal', detail: '10 min par jour', emoji: '🚶' },
  { xp: 30, label: 'Sérieux', detail: '15 min par jour', emoji: '🏃' },
  { xp: 50, label: 'Intense', detail: '20 min par jour', emoji: '🚀' },
];

export const AVATARS = ['👦', '👧', '👨', '👩', '🧔', '👱', '👴', '👵', '🧕', '🧑'];

/** Publicité : une pub plein écran au maximum toutes les N leçons terminées. */
export const ADS = {
  interstitialEvery: 3,
};
