import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Rend Tilish installable et jouable hors connexion (seulement en production)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}

// Outil de test en développement uniquement
if (import.meta.env.DEV) {
  import('./store/usePlayerStore').then(({ usePlayerStore }) => {
    (window as unknown as { __tilish: typeof usePlayerStore }).__tilish = usePlayerStore
  })
}
