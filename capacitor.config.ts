import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // ⚠️ Identifiant définitif sur le Play Store : à valider avant la première publication
  appId: 'com.tilish.app',
  appName: 'Tilish',
  webDir: 'dist',
  android: {
    backgroundColor: '#ffffff',
  },
  plugins: {
    // Affichage bord à bord : Capacitor fournit les hauteurs des barres système en CSS (--safe-area-inset-*)
    SystemBars: {
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
    },
    SplashScreen: {
      launchShowDuration: 1500,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      showSpinner: false,
    },
    LocalNotifications: {
      iconColor: '#10b981',
    },
  },
};

export default config;
