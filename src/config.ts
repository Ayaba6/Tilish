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
 * ⚠️ Ce sont les identifiants de TEST publics de Google : ils affichent des pubs de démonstration.
 * Avant la publication, remplace-les par tes propres identifiants AdMob et passe `testing` à false
 * (l'identifiant d'application se met aussi dans android/app/src/main/AndroidManifest.xml).
 */
export const ADMOB = {
  testing: true,
  appIdAndroid: 'ca-app-pub-3940256099942544~3347511713',
  units: {
    heart: 'ca-app-pub-3940256099942544/5224354917', // vidéo récompensée
    double_xp: 'ca-app-pub-3940256099942544/5224354917', // vidéo récompensée
    lesson_end: 'ca-app-pub-3940256099942544/1033173712', // plein écran
  },
};
