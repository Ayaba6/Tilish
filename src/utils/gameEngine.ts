import type { Word, Tile, TileType } from '../types/game';

const CONTENT: Record<TileType, (w: Word) => string> = {
  image: (w) => w.emoji,
  english: (w) => w.english,
  french: (w) => w.french,
};

export function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function generateBoard(words: Word[], types: TileType[]): Tile[] {
  const tiles: Tile[] = words.flatMap((word) =>
    types.map((type) => ({
      id: `${word.id}-${type}`,
      wordId: word.id,
      type,
      content: CONTENT[type](word),
      isMatched: false,
      isSelected: false,
    })),
  );
  return shuffle(tiles);
}

export function checkMatch(selectedTiles: Tile[], targetCount: number): boolean {
  if (selectedTiles.length !== targetCount) return false;
  const firstWordId = selectedTiles[0].wordId;
  const isSameWord = selectedTiles.every((tile) => tile.wordId === firstWordId);
  const hasDistinctTypes = new Set(selectedTiles.map((tile) => tile.type)).size === selectedTiles.length;
  return isSameWord && hasDistinctTypes;
}

/** 3 étoiles sans faute, 2 avec 1-2 erreurs, 1 sinon. */
export function computeStars(mistakes: number): number {
  if (mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}
