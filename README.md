# Tilish ✈️🇬🇧

**Apprends l'anglais en voyageant autour du monde.**

Tu incarnes un voyageur qui apprend l'anglais au fil de son parcours : Londres 🇬🇧, New York 🇺🇸, Sydney 🇦🇺…
Chaque ville propose des leçons courtes (2–3 min), puis un **défi** : un dialogue avec un personnage pour obtenir le tampon de la ville sur ton passeport.

## Mécaniques de jeu

- **Parcours** ville par ville, niveaux CECRL (A1 → A2 → …)
- **6 mini-jeux** : choix de traduction, écoute, paires, lettres mélangées, phrase à trous, phrase à reconstruire, + dialogues
- **Série de jours 🔥**, **XP ⚡**, **objectif quotidien**, **vies ❤️** (une vie revient toutes les 30 min)
- **Révision intelligente** : les mots ratés reviennent plus souvent (et rendent une vie)
- **Test de niveau** à l'inscription pour démarrer au bon endroit
- **Prononciation** avec l'accent de la ville (britannique, américain, australien)
- Installable sur téléphone (PWA) et jouable hors connexion

## Publicité

Les écrans sont prêts pour la pub (`src/ads/`) :
- **vidéo récompensée** : +1 vie (écran « Plus de vies », parcours, révision) ou XP doublés (fin de leçon)
- **pub plein écran** : au maximum une toutes les 3 leçons (`ADS.interstitialEvery` dans `src/config.ts`), jamais pendant une leçon

En développement ou avec `?ads=demo` dans l'URL, les pubs sont **simulées**. Sur le site en production, elles sont désactivées (`?ads=off` pour couper la démo).
Dans l'appli (Capacitor), Google AdMob sera branché dans `src/ads/ads.ts`.

## Lancer le projet

```bash
npm install
npm run dev      # développement
npm run build    # version de production dans dist/
```

## Où modifier quoi

- `src/data/journey.ts` : les villes, leçons, mots, phrases et dialogues (ajouter une ville = ajouter un objet)
- `src/engine/exercises.ts` : la fabrication des exercices et la correction
- `src/store/usePlayerStore.ts` : progression, XP, série, vies (sauvegardés dans le navigateur)
- `src/config.ts` : nom du jeu, vies, XP, objectifs quotidiens
- `scripts/make-icons.mjs` : régénère les icônes (`node scripts/make-icons.mjs`)
