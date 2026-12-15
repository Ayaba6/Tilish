import { LocalNotifications } from '@capacitor/local-notifications';
import { isNative } from './platform';

const ASKED_KEY = 'tilish-notif-asked';
const REMINDER_HOUR = 19; // rappel à 19 h
const DAYS_AHEAD = 7;

/** Demande l'autorisation d'envoyer des rappels (une seule fois, après la première leçon). */
export async function askReminderPermission(): Promise<void> {
  if (!isNative || localStorage.getItem(ASKED_KEY)) return;
  localStorage.setItem(ASKED_KEY, '1');
  try {
    await LocalNotifications.requestPermissions();
  } catch {
    // refus ou indisponible : pas grave
  }
}

/**
 * Programme les rappels des 7 prochains jours à 19 h.
 * Si le joueur a déjà joué aujourd'hui, pas de rappel ce soir.
 */
export async function scheduleReminders(opts: { streak: number; activeToday: boolean; cityName: string }) {
  if (!isNative) return;
  try {
    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') return;

    const pending = await LocalNotifications.getPending();
    if (pending.notifications.length) {
      await LocalNotifications.cancel({ notifications: pending.notifications.map((n) => ({ id: n.id })) });
    }

    const now = new Date();
    const notifications = [];
    for (let d = 0; d < DAYS_AHEAD; d++) {
      const at = new Date(now);
      at.setDate(now.getDate() + d);
      at.setHours(REMINDER_HOUR, 0, 0, 0);
      if (d === 0 && (opts.activeToday || at <= now)) continue;

      // Le jour même, la série est encore active ; après un jour manqué, on relance autrement
      const streakAlive = opts.streak > 0 && d <= 1;
      notifications.push({
        id: 1000 + d,
        title: streakAlive ? `🔥 Ta série de ${opts.streak} jour(s) t’attend !` : '✈️ Ton voyage t’attend',
        body: streakAlive
          ? `5 minutes d’anglais pour la garder. ${opts.cityName} t’attend !`
          : `Une petite leçon d’anglais aujourd’hui ? Direction ${opts.cityName} !`,
        schedule: { at, allowWhileIdle: true },
      });
    }
    if (notifications.length) await LocalNotifications.schedule({ notifications });
  } catch {
    // les rappels sont un bonus : une erreur ne doit pas bloquer le jeu
  }
}
