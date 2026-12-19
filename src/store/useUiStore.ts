import { create } from 'zustand';

/** État d'affichage passager (non sauvegardé) : carnet ouvert, vol en cours. */
interface UiState {
  /** Ville dont le carnet de voyage est ouvert */
  carnet: string | null;
  /** Vol animé entre deux villes */
  flight: { from: string; to: string } | null;
  openCarnet: (cityId: string | null) => void;
  startFlight: (from: string, to: string) => void;
  endFlight: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  carnet: null,
  flight: null,
  openCarnet: (carnet) => set({ carnet }),
  startFlight: (from, to) => set({ flight: { from, to } }),
  endFlight: () => set({ flight: null }),
}));
