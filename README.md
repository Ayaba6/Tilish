# Tilish 🀄🇬🇧

**Apprends l'anglais, une tuile à la fois.**

Tilish est un jeu de tuiles pour apprendre le vocabulaire anglais (pour les francophones).
On associe une image, un mot anglais et sa traduction, sur 16 niveaux qui retirent l'aide petit à petit :

| Étape | Niveaux | On associe |
|---|---|---|
| Débutant | 1–6 | image + anglais + français |
| Intermédiaire | 7–11 | image + anglais |
| Avancé | 12–16 | anglais + français |

Étoiles, progression sauvegardée, prononciation des mots, mode Révision des mots ratés, et installable sur téléphone (PWA, jouable hors connexion).

## Lancer le projet

```bash
npm install
npm run dev      # développement
npm run build    # version de production dans dist/
```

## Où modifier quoi

- `src/data/words.ts` : la banque de mots (anglais, français, emoji)
- `src/data/levels.ts` : les niveaux et les étapes
- `src/store/useGameStore.ts` : les règles du jeu et la sauvegarde
- `scripts/make-icons.mjs` : régénère les icônes (`node scripts/make-icons.mjs`)
