import type { Word } from '../types/game';

type RawWord = [id: string, english: string, french: string, emoji: string];

function group(category: string, raw: RawWord[]): Word[] {
  return raw.map(([id, english, french, emoji]) => ({ id, english, french, emoji, category }));
}

export const WORDS: Word[] = [
  // ───────── DÉBUTANT ─────────
  ...group('animals', [
    ['cat', 'Cat', 'Chat', '🐱'],
    ['dog', 'Dog', 'Chien', '🐶'],
    ['bird', 'Bird', 'Oiseau', '🐦'],
    ['fish', 'Fish', 'Poisson', '🐟'],
    ['cow', 'Cow', 'Vache', '🐮'],
    ['horse', 'Horse', 'Cheval', '🐴'],
    ['duck', 'Duck', 'Canard', '🦆'],
    ['rabbit', 'Rabbit', 'Lapin', '🐰'],
  ]),
  ...group('colors', [
    ['red', 'Red', 'Rouge', '🔴'],
    ['blue', 'Blue', 'Bleu', '🔵'],
    ['green', 'Green', 'Vert', '🟢'],
    ['yellow', 'Yellow', 'Jaune', '🟡'],
    ['black', 'Black', 'Noir', '⚫'],
    ['white', 'White', 'Blanc', '⚪'],
    ['color-orange', 'Orange', 'Orange', '🟠'],
    ['purple', 'Purple', 'Violet', '🟣'],
    ['brown', 'Brown', 'Marron', '🟤'],
  ]),
  ...group('fruits', [
    ['apple', 'Apple', 'Pomme', '🍎'],
    ['banana', 'Banana', 'Banane', '🍌'],
    ['strawberry', 'Strawberry', 'Fraise', '🍓'],
    ['grapes', 'Grapes', 'Raisin', '🍇'],
    ['lemon', 'Lemon', 'Citron', '🍋'],
    ['cherry', 'Cherry', 'Cerise', '🍒'],
  ]),
  ...group('numbers', [
    ['one', 'One', 'Un', '1️⃣'],
    ['two', 'Two', 'Deux', '2️⃣'],
    ['three', 'Three', 'Trois', '3️⃣'],
    ['four', 'Four', 'Quatre', '4️⃣'],
    ['five', 'Five', 'Cinq', '5️⃣'],
    ['ten', 'Ten', 'Dix', '🔟'],
  ]),

  // ───────── INTERMÉDIAIRE ─────────
  ...group('house', [
    ['house', 'House', 'Maison', '🏠'],
    ['bed', 'Bed', 'Lit', '🛏️'],
    ['chair', 'Chair', 'Chaise', '🪑'],
    ['door', 'Door', 'Porte', '🚪'],
    ['window', 'Window', 'Fenêtre', '🪟'],
    ['key', 'Key', 'Clé', '🔑'],
    ['bath', 'Bath', 'Baignoire', '🛁'],
  ]),
  ...group('body', [
    ['eye', 'Eye', 'Œil', '👁️'],
    ['ear', 'Ear', 'Oreille', '👂'],
    ['nose', 'Nose', 'Nez', '👃'],
    ['mouth', 'Mouth', 'Bouche', '👄'],
    ['hand', 'Hand', 'Main', '✋'],
    ['foot', 'Foot', 'Pied', '🦶'],
    ['tooth', 'Tooth', 'Dent', '🦷'],
  ]),
  ...group('clothes', [
    ['shirt', 'T-shirt', 'T-shirt', '👕'],
    ['trousers', 'Trousers', 'Pantalon', '👖'],
    ['dress', 'Dress', 'Robe', '👗'],
    ['shoe', 'Shoe', 'Chaussure', '👟'],
    ['hat', 'Hat', 'Chapeau', '🎩'],
    ['sock', 'Sock', 'Chaussette', '🧦'],
    ['coat', 'Coat', 'Manteau', '🧥'],
  ]),
  ...group('food', [
    ['bread', 'Bread', 'Pain', '🍞'],
    ['cheese', 'Cheese', 'Fromage', '🧀'],
    ['egg', 'Egg', 'Œuf', '🥚'],
    ['milk', 'Milk', 'Lait', '🥛'],
    ['rice', 'Rice', 'Riz', '🍚'],
    ['meat', 'Meat', 'Viande', '🥩'],
    ['cake', 'Cake', 'Gâteau', '🍰'],
  ]),

  // ───────── AVANCÉ ─────────
  ...group('verbs', [
    ['eat', 'To eat', 'Manger', '🍽️'],
    ['drink', 'To drink', 'Boire', '🥤'],
    ['sleep', 'To sleep', 'Dormir', '😴'],
    ['run', 'To run', 'Courir', '🏃'],
    ['read', 'To read', 'Lire', '📖'],
    ['write', 'To write', 'Écrire', '✍️'],
    ['swim', 'To swim', 'Nager', '🏊'],
    ['sing', 'To sing', 'Chanter', '🎤'],
  ]),
  ...group('adjectives', [
    ['big', 'Big', 'Grand', '🐘'],
    ['small', 'Small', 'Petit', '🐜'],
    ['hot', 'Hot', 'Chaud', '🔥'],
    ['cold', 'Cold', 'Froid', '🥶'],
    ['happy', 'Happy', 'Heureux', '😀'],
    ['sad', 'Sad', 'Triste', '😢'],
    ['fast', 'Fast', 'Rapide', '🚀'],
    ['slow', 'Slow', 'Lent', '🐢'],
  ]),
  ...group('nature', [
    ['sun', 'Sun', 'Soleil', '☀️'],
    ['rain', 'Rain', 'Pluie', '🌧️'],
    ['snow', 'Snow', 'Neige', '❄️'],
    ['wind', 'Wind', 'Vent', '🌬️'],
    ['cloud', 'Cloud', 'Nuage', '☁️'],
    ['tree', 'Tree', 'Arbre', '🌳'],
    ['flower', 'Flower', 'Fleur', '🌸'],
    ['mountain', 'Mountain', 'Montagne', '⛰️'],
  ]),
  ...group('jobs', [
    ['doctor', 'Doctor', 'Médecin', '🧑‍⚕️'],
    ['teacher', 'Teacher', 'Professeur', '🧑‍🏫'],
    ['cook', 'Cook', 'Cuisinier', '🧑‍🍳'],
    ['farmer', 'Farmer', 'Agriculteur', '🧑‍🌾'],
    ['firefighter', 'Firefighter', 'Pompier', '🧑‍🚒'],
    ['pilot', 'Pilot', 'Pilote', '🧑‍✈️'],
  ]),
];

export const WORDS_BY_ID: Record<string, Word> = Object.fromEntries(WORDS.map((w) => [w.id, w]));
