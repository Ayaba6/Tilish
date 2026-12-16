export const APP_NAME = 'Tilish';
export const APP_TAGLINE = 'Apprends l’anglais en voyageant autour du monde';

/** Politique de confidentialité (adresse absolue : dans l'appli Android, elle s'ouvre dans le navigateur). */
export const PRIVACY_URL = 'https://tilish.vercel.app/privacy.html';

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

/**
 * Google AdMob (appli Android).
 * - appIdAndroid : identifiant de l'appli Tilish dans AdMob (aussi dans android/app/src/main/AndroidManifest.xml)
 * - units : les blocs d'annonces Tilish, avec leur format AdMob
 * - testing : pubs de démonstration de Google, sauf pour la version Play Store
 *   (compilée avec « node scripts/android-build.mjs release », qui active VITE_ADMOB_LIVE dans .env.release).
 */
export const ADMOB = {
  testing: import.meta.env.VITE_ADMOB_LIVE !== 'true',
  appIdAndroid: 'ca-app-pub-5173172395991408~2004059105',
  units: {
    heart: { id: 'ca-app-pub-5173172395991408/9797779484', format: 'rewarded' }, // +1 vie
    double_xp: { id: 'ca-app-pub-5173172395991408/4737024498', format: 'rewarded_interstitial' }, // XP doublés en fin de leçon
    lesson_end: { id: 'ca-app-pub-5173172395991408/3615514516', format: 'interstitial' }, // plein écran
  },
};
