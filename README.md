# Tilish ✈️🇬🇧

**Apprends l'anglais en voyageant autour du monde.**

Tu incarnes un voyageur qui apprend l'anglais au fil de son parcours : Londres 🇬🇧, New York 🇺🇸, Sydney 🇦🇺, Dublin 🇮🇪, Toronto 🇨🇦, San Francisco 🇺🇸 et Le Cap 🇿🇦 (du niveau A1 au B1).
Chaque ville propose des leçons courtes (2–3 min), puis un **défi** : un dialogue avec un personnage pour obtenir le tampon de la ville sur ton passeport.

## Mécaniques de jeu

- **Parcours** ville par ville, niveaux CECRL (A1 → A2 → …)
- **6 mini-jeux** : choix de traduction, écoute, paires, lettres mélangées, phrase à trous, phrase à reconstruire, + dialogues
- **Série de jours 🔥**, **XP ⚡**, **objectif quotidien**, **vies ❤️** (une vie revient toutes les 30 min)
- **Pièges des francophones ⚠️** : faux amis (*actually* ≠ actuellement) et erreurs typiques (*I am agree*), expliqués en français, dans chaque leçon et en mode dédié
- **Parle ! 🎤** : dire les phrases à voix haute (reconnaissance vocale du téléphone, correction tolérante), y compris la dernière réplique de chaque défi
- **Guide de survie 📖** : phrases utiles (urgences, aéroport, restaurant, hôtel…) à écouter hors connexion, débloquées ville après ville
- **Révision intelligente** : les mots ratés reviennent plus souvent (et rendent une vie)
- **Test de niveau** à l'inscription pour démarrer au bon endroit
- **Prononciation** avec l'accent de la ville (britannique, américain, australien, irlandais, canadien, sud-africain)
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

## Appli Android (Capacitor)

Le dossier `android/` contient le projet Android natif. Dans l'appli, on a en plus :
- la **voix native** du téléphone (`src/utils/speech.ts`)
- des **rappels quotidiens à 19 h** pour garder sa série (`src/native/reminders.ts`)
- **Google AdMob** + formulaire de consentement RGPD (`src/ads/admob.ts`), en **mode test** pour l'instant (pubs de démonstration, même avec les vrais identifiants Tilish)
- le bouton retour d'Android, l'écran de démarrage et les icônes adaptatives

```bash
npm run build && npx cap sync android   # copier la dernière version du jeu dans l'appli
npx cap open android                    # ouvrir dans Android Studio (bouton ▶ pour lancer)
```

Compiler :

```bash
npm run android:test      # APK de test (pubs de démonstration) → android/app/build/outputs/apk/debug/app-debug.apk
npm run android:release   # AAB signé pour le Play Store (vraies pubs) → android/app/build/outputs/bundle/release/app-release.aab
```

La version Play Store est signée avec la clé `C:\Users\USER\tilish-keys\tilish-upload.jks` (chemin dans `android/keystore.properties`, jamais commité). Le mot de passe se donne dans la variable `TILISH_STORE_PASSWORD` du terminal. À chaque mise à jour, augmenter `versionCode` dans `android/app/build.gradle`.

Avant publication : passer `ADMOB.testing` à `false` dans `src/config.ts` (les identifiants Tilish sont déjà en place, aussi dans `AndroidManifest.xml`), et valider `appId` dans `capacitor.config.ts`. Le fichier `public/app-ads.txt` prouve à AdMob que l'appli est à toi.

## Où modifier quoi

- `src/data/journey.ts` : les villes, leçons, mots, phrases et dialogues (ajouter une ville = ajouter un objet)
- `src/data/traps.ts` : les faux amis et erreurs typiques de chaque ville
- `src/engine/speechMatch.ts` et `src/native/voice.ts` : l'exercice oral « Parle ! »
- `src/data/guide.ts` : les phrases du guide de survie
- `src/engine/exercises.ts` : la fabrication des exercices et la correction
- `src/store/usePlayerStore.ts` : progression, XP, série, vies (sauvegardés dans le navigateur)
- `src/config.ts` : nom du jeu, vies, XP, objectifs quotidiens
- `scripts/make-icons.mjs` : régénère les icônes (`node scripts/make-icons.mjs`)
