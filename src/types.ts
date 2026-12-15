export interface Word {
  id: string;
  en: string;
  fr: string;
  emoji: string;
}

export interface Sentence {
  en: string;
  fr: string;
  /** Mot à trouver dans l'exercice « phrase à trous » */
  blank?: string;
}

export interface DialogueTurn {
  npc: string;
  npcFr: string;
  /** La première réponse est la bonne (mélangée à l'affichage). `{name}` = prénom du joueur. */
  replies: string[];
}

export interface Lesson {
  id: string;
  title: string;
  emoji: string;
  words: Word[];
  sentences: Sentence[];
}

export interface Boss {
  id: string;
  character: string;
  emoji: string;
  situation: string;
  turns: DialogueTurn[];
}

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2';

export interface City {
  id: string;
  name: string;
  country: string;
  flag: string;
  cefr: Cefr;
  accent: string; // langue de la synthèse vocale (en-GB, en-US, en-AU…)
  color: string;
  colorDark: string;
  intro: string;
  lessons: Lesson[];
  boss: Boss;
}

/** Un piège pour francophones : faux ami ou erreur typique. */
export type Trap =
  | { kind: 'falsefriend'; id: string; en: string; real: string; trap: string; tip: string }
  | { kind: 'mistake'; id: string; fr: string; right: string; wrong: string; tip: string };

export interface PathNode {
  id: string;
  type: 'lesson' | 'boss';
  city: City;
  lesson?: Lesson;
  boss?: Boss;
  index: number;
  indexInCity: number;
}

interface ExerciseBase {
  key: string;
  wordIds: string[];
  cityId?: string;
}

export type ChooseExercise = ExerciseBase & {
  kind: 'choose';
  word: Word;
  direction: 'en-fr' | 'fr-en';
  options: Word[];
  isNew?: boolean;
};
export type ListenExercise = ExerciseBase & { kind: 'listen'; word: Word; options: Word[] };
export type MatchExercise = ExerciseBase & { kind: 'match'; words: Word[] };
export type SpellExercise = ExerciseBase & { kind: 'spell'; word: Word; letters: string[] };
export type FillExercise = ExerciseBase & {
  kind: 'fill';
  sentence: Sentence;
  blank: string;
  before: string;
  after: string;
  options: string[];
};
export type OrderExercise = ExerciseBase & {
  kind: 'order';
  sentence: Sentence;
  tokens: string[];
  answer: string[];
};
export type DialogueExercise = ExerciseBase & {
  kind: 'dialogue';
  npc: string;
  npcFr: string;
  replies: string[];
  answer: number;
  character: string;
  emoji: string;
};

export type TrapExercise = ExerciseBase & {
  kind: 'trap';
  trap: Trap;
  options: string[];
  answer: number;
};

/** Parle ! : dire une phrase à voix haute (éventuellement en réponse à un personnage) */
export type SpeakExercise = ExerciseBase & {
  kind: 'speak';
  text: string;
  fr: string;
  npc?: { character: string; emoji: string; line: string };
};

export type Exercise =
  | ChooseExercise
  | ListenExercise
  | MatchExercise
  | SpellExercise
  | FillExercise
  | OrderExercise
  | DialogueExercise
  | TrapExercise
  | SpeakExercise;

export type SessionKind = 'lesson' | 'boss' | 'review' | 'placement' | 'traps';

export interface Session {
  kind: SessionKind;
  title: string;
  nodeId?: string;
  city?: City;
  exercises: Exercise[];
}

export interface WordStats {
  errorCount: number;
  successCount: number;
  lastReviewed: number;
}

export type AnswerStatus = 'idle' | 'correct' | 'wrong';
