import { create } from 'zustand';

/**
 * Service de publicité de Tilish.
 *
 * Aujourd'hui :
 *  - en développement, ou avec ?ads=demo dans l'URL → pubs SIMULÉES (pour tester les écrans)
 *  - sur le site en production → pas de pub, les boutons sont masqués
 * Plus tard (appli Capacitor) : on branchera Google AdMob ici, sans toucher aux écrans.
 */

export type AdKind = 'rewarded' | 'interstitial';
/** Emplacements : chacun correspondra à un « bloc d'annonces » AdMob. */
export type AdPlacement = 'heart' | 'double_xp' | 'lesson_end';

interface AdRequest {
  kind: AdKind;
  placement: AdPlacement;
  /** true si la pub a été vue jusqu'au bout (récompense accordée) */
  resolve: (completed: boolean) => void;
}

export const useAdStore = create<{ request: AdRequest | null }>(() => ({ request: null }));

const DEMO_KEY = 'tilish-ads-demo';

function detectProvider(): 'simulated' | 'none' {
  if (typeof window === 'undefined') return 'none';
  const param = new URLSearchParams(window.location.search).get('ads');
  if (param === 'demo') sessionStorage.setItem(DEMO_KEY, '1');
  if (param === 'off') sessionStorage.removeItem(DEMO_KEY);
  if (import.meta.env.DEV || sessionStorage.getItem(DEMO_KEY)) return 'simulated';
  return 'none';
}

const provider = detectProvider();

const request = (kind: AdKind, placement: AdPlacement) =>
  new Promise<boolean>((resolve) => useAdStore.setState({ request: { kind, placement, resolve } }));

export const ads = {
  provider,
  /** Les pubs sont-elles disponibles ? (sinon on cache les boutons « Regarder une pub ») */
  available: () => provider !== 'none',
  /** Vidéo récompensée : renvoie true si le joueur l'a regardée jusqu'au bout. */
  showRewarded: (placement: AdPlacement): Promise<boolean> =>
    provider === 'none' ? Promise.resolve(false) : request('rewarded', placement),
  /** Pub plein écran entre deux leçons. */
  showInterstitial: async (placement: AdPlacement): Promise<void> => {
    if (provider !== 'none') await request('interstitial', placement);
  },
};
