import type { Level, StageId } from '../types/game';

export interface Stage {
  id: StageId;
  name: string;
  description: string;
  accent: string; // classes Tailwind pour la couleur de l'étape
}

export const STAGES: Stage[] = [
  {
    id: 'beginner',
    name: 'Débutant',
    description: 'Image + anglais + français : on découvre les mots.',
    accent: 'from-emerald-500 to-emerald-700 border-emerald-300',
  },
  {
    id: 'intermediate',
    name: 'Intermédiaire',
    description: 'Plus de français : associe l’image au mot anglais.',
    accent: 'from-sky-500 to-indigo-700 border-sky-300',
  },
  {
    id: 'advanced',
    name: 'Avancé',
    description: 'Plus d’image : traduis directement anglais ↔ français.',
    accent: 'from-fuchsia-500 to-purple-800 border-fuchsia-300',
  },
];

const B = { stage: 'beginner', mode: 'trio', hints: 3, shuffles: 3 } as const;
const I = { stage: 'intermediate', mode: 'pair-image', hints: 2, shuffles: 2 } as const;
const A = { stage: 'advanced', mode: 'pair-text', hints: 1, shuffles: 1 } as const;

export const LEVELS: Level[] = [
  // Débutant — trios, 3 à 5 mots
  { id: 1, ...B, title: 'Les animaux', emoji: '🐱', wordIds: ['cat', 'dog', 'bird'] },
  { id: 2, ...B, title: 'Les couleurs', emoji: '🎨', wordIds: ['red', 'blue', 'green', 'yellow'] },
  { id: 3, ...B, title: 'Les fruits', emoji: '🍎', wordIds: ['apple', 'banana', 'strawberry', 'grapes'] },
  { id: 4, ...B, title: 'La ferme', emoji: '🐮', wordIds: ['fish', 'cow', 'horse', 'duck', 'rabbit'] },
  { id: 5, ...B, title: 'Encore des couleurs', emoji: '🌈', wordIds: ['black', 'white', 'color-orange', 'purple', 'brown'] },
  { id: 6, ...B, title: 'Les nombres', emoji: '🔢', wordIds: ['one', 'two', 'three', 'four', 'five'] },

  // Intermédiaire — paires image/anglais, 6 à 8 mots
  { id: 7, ...I, title: 'La maison', emoji: '🏠', wordIds: ['house', 'bed', 'chair', 'door', 'window', 'key'] },
  { id: 8, ...I, title: 'Le corps', emoji: '✋', wordIds: ['eye', 'ear', 'nose', 'mouth', 'hand', 'foot'] },
  { id: 9, ...I, title: 'Les vêtements', emoji: '👕', wordIds: ['shirt', 'trousers', 'dress', 'shoe', 'hat', 'sock'] },
  { id: 10, ...I, title: 'Au petit-déjeuner', emoji: '🍞', wordIds: ['bread', 'cheese', 'egg', 'milk', 'rice', 'cake'] },
  {
    id: 11, ...I, title: 'Grand mélange', emoji: '🎲',
    wordIds: ['lemon', 'cherry', 'ten', 'bath', 'tooth', 'coat', 'meat', 'cat'],
  },

  // Avancé — paires anglais/français, 6 à 8 mots
  { id: 12, ...A, title: 'Les verbes', emoji: '🏃', wordIds: ['eat', 'drink', 'sleep', 'run', 'read', 'write'] },
  { id: 13, ...A, title: 'Les adjectifs', emoji: '😀', wordIds: ['big', 'small', 'hot', 'cold', 'happy', 'sad'] },
  { id: 14, ...A, title: 'La nature', emoji: '🌳', wordIds: ['sun', 'rain', 'snow', 'wind', 'cloud', 'tree', 'flower'] },
  { id: 15, ...A, title: 'Les métiers', emoji: '🧑‍🍳', wordIds: ['doctor', 'teacher', 'cook', 'farmer', 'firefighter', 'pilot'] },
  {
    id: 16, ...A, title: 'Le défi final', emoji: '🏆',
    wordIds: ['swim', 'sing', 'fast', 'slow', 'mountain', 'window', 'strawberry', 'purple'],
  },
];

export const REVIEW_LEVEL_ID = 0;
