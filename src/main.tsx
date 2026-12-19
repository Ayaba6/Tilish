import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/800.css'
import '@fontsource/nunito/900.css'
import './index.css'
import { initNative } from './native/setup'
import { isNative } from './native/platform'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Fonctions natives (appli Android/iOS uniquement)
initNative()

// Rend Tilish installable et jouable hors connexion (site web, en production)
if (import.meta.env.PROD && !isNative && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

// Outil de test en développement uniquement
if (import.meta.env.DEV) {
  Promise.all([import('./store/usePlayerStore'), import('./store/useUiStore')]).then(([{ usePlayerStore }, { useUiStore }]) => {
    const w = window as unknown as { __tilish: typeof usePlayerStore; __tilishUi: typeof useUiStore }
    w.__tilish = usePlayerStore
    w.__tilishUi = useUiStore
  })
}
