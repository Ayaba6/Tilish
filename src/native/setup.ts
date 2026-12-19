import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { isNative, platform } from './platform';
import { usePlayerStore, currentNodeIndex, currentStreak } from '../store/usePlayerStore';
import { useAdStore } from '../ads/ads';
import { useUiStore } from '../store/useUiStore';
import { initAdMob } from '../ads/admob';
import { scheduleReminders } from './reminders';
import { PATH, CITIES } from '../data/journey';
import { dayKey } from '../engine/dates';

/** Réglages propres à l'appli (Android/iOS). Ne fait rien sur le site web. */
export function initNative(): void {
  if (!isNative) return;

  if (platform === 'android') {
    StatusBar.setStyle({ style: Style.Light }).catch(() => {});
    StatusBar.setBackgroundColor({ color: '#ffffff' }).catch(() => {});
  }
  setTimeout(() => SplashScreen.hide().catch(() => {}), 300);

  initAdMob();

  // Bouton « retour » d'Android
  App.addListener('backButton', () => {
    if (useAdStore.getState().request) return;
    const s = usePlayerStore.getState();
    const ui = useUiStore.getState();
    if (ui.carnet) {
      ui.openCarnet(null);
    } else if (ui.flight) {
      ui.endFlight();
    } else if (s.session) {
      if (confirm('Quitter ? Ta progression dans cette leçon sera perdue.')) s.endSession();
    } else if (s.tab !== 'path') {
      s.setTab('path');
    } else {
      App.exitApp();
    }
  });

  // Rappels quotidiens : recalculés au démarrage et à chaque progression
  const refresh = () => {
    const s = usePlayerStore.getState();
    if (!s.profile) return;
    const node = PATH[Math.min(currentNodeIndex(s.completed), PATH.length - 1)];
    scheduleReminders({
      streak: currentStreak(s),
      activeToday: s.lastActiveDay === dayKey(),
      cityName: (node?.city ?? CITIES[0]).name,
    });
  };
  refresh();
  usePlayerStore.subscribe((state, prev) => {
    if (state.lastActiveDay !== prev.lastActiveDay || state.streak !== prev.streak || state.completed !== prev.completed) {
      refresh();
    }
  });
  App.addListener('resume', refresh);
}
