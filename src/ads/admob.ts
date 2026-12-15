import {
  AdMob,
  AdmobConsentStatus,
  InterstitialAdPluginEvents,
  RewardAdPluginEvents,
} from '@capacitor-community/admob';
import type { PluginListenerHandle } from '@capacitor/core';
import { ADMOB } from '../config';
import type { AdPlacement } from './ads';

let ready: Promise<void> | null = null;

/** Initialise AdMob et affiche le formulaire de consentement RGPD si nécessaire. */
export function initAdMob(): Promise<void> {
  ready ??= (async () => {
    try {
      await AdMob.initialize({ initializeForTesting: ADMOB.testing });
      const consent = await AdMob.requestConsentInfo();
      if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
        await AdMob.showConsentForm();
      }
    } catch {
      // pas de pub possible : le jeu continue sans
    }
  })();
  return ready;
}

/** Attend un événement AdMob (fermeture de la pub), avec une sécurité au cas où il n'arrive jamais. */
function waitFor(event: string, handles: PluginListenerHandle[], timeoutMs = 120_000): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, timeoutMs);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (AdMob.addListener as any)(event, () => {
      clearTimeout(timer);
      resolve();
    }).then((h: PluginListenerHandle) => handles.push(h));
  });
}

const noAd = () => alert('Aucune pub disponible pour le moment. Réessaie dans un instant !');

export async function showRewardedAdMob(placement: AdPlacement): Promise<boolean> {
  await initAdMob();
  const handles: PluginListenerHandle[] = [];
  let rewarded = false;
  try {
    handles.push(await AdMob.addListener(RewardAdPluginEvents.Rewarded, () => (rewarded = true)));
    const dismissed = waitFor(RewardAdPluginEvents.Dismissed, handles);
    await AdMob.prepareRewardVideoAd({ adId: ADMOB.units[placement], isTesting: ADMOB.testing });
    await AdMob.showRewardVideoAd();
    await dismissed;
  } catch {
    if (!rewarded) noAd();
  } finally {
    handles.forEach((h) => h.remove());
  }
  return rewarded;
}

export async function showInterstitialAdMob(placement: AdPlacement): Promise<void> {
  await initAdMob();
  const handles: PluginListenerHandle[] = [];
  try {
    const dismissed = waitFor(InterstitialAdPluginEvents.Dismissed, handles);
    await AdMob.prepareInterstitial({ adId: ADMOB.units[placement], isTesting: ADMOB.testing });
    await AdMob.showInterstitial();
    await dismissed;
  } catch {
    // pas de pub disponible : on continue simplement
  } finally {
    handles.forEach((h) => h.remove());
  }
}
