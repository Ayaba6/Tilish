export interface Word {
  id: string;
  english: string;
  french: string;
  emoji: string;
  category: string;
}

export type TileType = 'image' | 'english' | 'french';

export interface Tile {
  id: string;
  wordId: string;
  type: TileType;
  content: string;
  isMatched: boolean;
  isSelected: boolean;
  isHint?: boolean;
  isError?: boolean;
}

export interface WordStats {
  errorCount: number;
  successCount: number;
  lastReviewed: number; // Timestamp
}

export type StageId = 'beginner' | 'intermediate' | 'advanced';

/**
 * Mode de jeu d'un niveau :
 * - trio       : image + anglais + français (débutant)
 * - pair-image : image + anglais, sans le français (intermédiaire)
 * - pair-text  : anglais + français, sans image (avancé)
 */
export type LevelMode = 'trio' | 'pair-image' | 'pair-text';

export interface Level {
  id: number;
  stage: StageId;
  title: string;
  emoji: string;
  wordIds: string[];
  mode: LevelMode;
  hints: number;
  shuffles: number;
}

export const MODE_TILE_TYPES: Record<LevelMode, TileType[]> = {
  trio: ['image', 'english', 'french'],
  'pair-image': ['image', 'english'],
  'pair-text': ['english', 'french'],
};

export const MODE_INSTRUCTIONS: Record<LevelMode, string> = {
  trio: "Associe l'image, le mot anglais et sa traduction",
  'pair-image': "Associe chaque image à son mot anglais",
  'pair-text': 'Associe chaque mot anglais à sa traduction',
};
