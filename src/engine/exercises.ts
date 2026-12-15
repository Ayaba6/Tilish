import type {
  Boss, City, ChooseExercise, DialogueExercise, Exercise, FillExercise, Lesson, ListenExercise,
  MatchExercise, OrderExercise, Sentence, SpeakExercise, SpellExercise, Trap, TrapExercise, Word,
} from '../types';
import { cityWords } from '../data/journey';
import { ALL_TRAPS, TRAPS_BY_CITY, trapStatId } from '../data/traps';
import { pick, sample, shuffle, uniqueBy } from './random';
import { bestSpeechMatch, SPEECH_PASS } from './speechMatch';

/** Valeur de l'exercice oral quand le joueur ne peut pas parler maintenant. */
export const SPEAK_SKIP = '__skip__';

let seq = 0;
const key = (kind: string) => `${kind}-${seq++}`;

export const norm = (s: string) =>
  s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();

/** Découpe une phrase en mots, sans la ponctuation (garde les apostrophes internes). */
export const tokenize = (sentence: string): string[] =>
  sentence
    .split(/\s+/)
    .map((t) => t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}'’]+$/gu, ''))
    .filter(Boolean);

const isSpellable = (w: Word) => /^[A-Za-z]{2,9}$/.test(w.en);

function distractors(word: Word, pool: Word[], n = 3): Word[] {
  const others = pool.filter(
    (p) => p.id !== word.id && norm(p.en) !== norm(word.en) && norm(p.fr) !== norm(word.fr),
  );
  return sample(uniqueBy(others, (p) => norm(p.en)), n);
}

// ───────────── Fabriques d'exercices ─────────────

export const choose = (word: Word, direction: 'en-fr' | 'fr-en', pool: Word[], isNew = false): ChooseExercise => ({
  key: key('choose'),
  kind: 'choose',
  word,
  direction,
  isNew,
  options: shuffle([word, ...distractors(word, pool)]),
  wordIds: [word.id],
});

export const listen = (word: Word, pool: Word[]): ListenExercise => ({
  key: key('listen'),
  kind: 'listen',
  word,
  options: shuffle([word, ...distractors(word, pool)]),
  wordIds: [word.id],
});

export const match = (words: Word[]): MatchExercise => ({
  key: key('match'),
  kind: 'match',
  words,
  wordIds: words.map((w) => w.id),
});

export function spell(word: Word): SpellExercise {
  const letters = word.en.toLowerCase().split('');
  const extra = sample('abcdefghijklmnoprstuwy'.split('').filter((l) => !letters.includes(l)), 2);
  return { key: key('spell'), kind: 'spell', word, letters: shuffle([...letters, ...extra]), wordIds: [word.id] };
}

export function fill(sentence: Sentence, pool: string[], wordIds: string[] = []): FillExercise {
  const raw = sentence.en.split(' ');
  const clean = tokenize(sentence.en);
  const blank = sentence.blank ?? [...clean].sort((a, b) => b.length - a.length)[0];
  const found = raw.findIndex((t) => norm(tokenize(t)[0] ?? '') === norm(blank));
  const i = found >= 0 ? found : 0;
  const token = raw[i];
  const at = token.toLowerCase().indexOf(blank.toLowerCase());
  const before = [...raw.slice(0, i), token.slice(0, at)].join(' ').trimEnd();
  const after = [token.slice(at + blank.length), ...raw.slice(i + 1)].join(' ');
  const options = sample(
    uniqueBy(pool.filter((p) => p.length > 1 && norm(p) !== norm(blank)), norm),
    3,
  );
  return {
    key: key('fill'),
    kind: 'fill',
    sentence,
    blank,
    before,
    after,
    options: shuffle([blank, ...options]),
    wordIds,
  };
}

export function order(sentence: Sentence, pool: string[], wordIds: string[] = []): OrderExercise {
  const answer = tokenize(sentence.en);
  const inAnswer = new Set(answer.map(norm));
  const extra = sample(uniqueBy(pool.filter((p) => !inAnswer.has(norm(p))), norm), 2);
  return { key: key('order'), kind: 'order', sentence, answer, tokens: shuffle([...answer, ...extra]), wordIds };
}

export function dialogue(boss: Boss, turnIndex: number, playerName: string): DialogueExercise {
  const turn = boss.turns[turnIndex];
  const replies = turn.replies.map((r) => r.replace('{name}', playerName || 'Alex'));
  const shuffled = shuffle(replies);
  return {
    key: key('dialogue'),
    kind: 'dialogue',
    npc: turn.npc,
    npcFr: turn.npcFr,
    replies: shuffled,
    answer: shuffled.indexOf(replies[0]),
    character: boss.character,
    emoji: boss.emoji,
    wordIds: [],
  };
}

/** Piège : faux ami (choisir le vrai sens) ou erreur typique (choisir la phrase correcte). */
export function trap(t: Trap): TrapExercise {
  let options: string[];
  let correct: string;
  if (t.kind === 'falsefriend') {
    correct = t.real;
    const others = ALL_TRAPS.flatMap((o) =>
      // on évite un sens identique au piège (ex. « assist » / « attend » : « Assister à »)
      o.kind === 'falsefriend' && o.id !== t.id && norm(o.real) !== norm(t.trap) ? [o.real] : [],
    );
    options = shuffle([t.real, t.trap, ...sample(others, 2)]);
  } else {
    correct = t.right;
    options = shuffle([t.right, t.wrong]);
  }
  return { key: key('trap'), kind: 'trap', trap: t, options, answer: options.indexOf(correct), wordIds: [trapStatId(t)] };
}

export const speakEx = (text: string, fr: string, wordIds: string[] = [], npc?: SpeakExercise['npc']): SpeakExercise => ({
  key: key('speak'),
  kind: 'speak',
  text,
  fr,
  npc,
  wordIds,
});

// ───────────── Sessions ─────────────

const wordsInSentence = (sentence: Sentence, words: Word[]) => {
  const tokens = new Set(tokenize(sentence.en).map(norm));
  return words.filter((w) => tokens.has(norm(w.en.replace(/^to /i, '')))).map((w) => w.id);
};

/** Une leçon : on découvre les mots, puis on les réutilise dans des exercices variés. */
export function buildLesson(lesson: Lesson, city: City, withSpeak = false): Exercise[] {
  const pool = cityWords(city);
  const words = lesson.words;
  const tokenPool = [
    ...city.lessons.flatMap((l) => l.sentences.flatMap((s) => tokenize(s.en))),
    ...pool.filter((w) => !w.en.includes(' ')).map((w) => w.en.toLowerCase()),
  ];
  const out: Exercise[] = [];

  words.forEach((word, i) => {
    out.push(choose(word, 'en-fr', pool, true));
    if (i % 2 === 1) out.push(listen(pick(words.slice(0, i + 1)), pool));
  });
  out.push(match(sample(words, 5)));

  const spellable = words.filter(isSpellable);
  if (spellable.length) out.push(spell(pick(spellable)));

  const [s1, s2, s3] = lesson.sentences;
  if (s1) out.push(fill(s1, tokenPool, wordsInSentence(s1, words)));
  // Parle ! : répéter une phrase de la leçon à voix haute
  const oral = s3 ?? s1;
  if (withSpeak && oral) out.push(speakEx(oral.en, oral.fr, wordsInSentence(oral, words)));
  if (s2) out.push(order(s2, tokenPool, wordsInSentence(s2, words)));
  out.push(choose(pick(words), 'fr-en', pool));
  // Un piège de francophone par leçon (chaque leçon de la ville en a un différent)
  const traps = TRAPS_BY_CITY[city.id] ?? [];
  const li = city.lessons.indexOf(lesson);
  if (traps.length) out.push(trap(traps[(li * 2) % traps.length]), trap(traps[(li * 2 + 1) % traps.length]));
  if (s3) out.push(order(s3, tokenPool, wordsInSentence(s3, words)));

  return out;
}

/** Le défi de fin de ville : un dialogue avec un personnage. */
export function buildBoss(boss: Boss, playerName: string, withSpeak = false): Exercise[] {
  const out: Exercise[] = boss.turns.map((_, i) => dialogue(boss, i, playerName));
  if (withSpeak) {
    // La dernière réplique se dit à voix haute
    const last = boss.turns[boss.turns.length - 1];
    const reply = last.replies[0].replace('{name}', playerName || 'Alex');
    out[out.length - 1] = speakEx(reply, last.npcFr, [], { character: boss.character, emoji: boss.emoji, line: last.npc });
  }
  return out;
}

/** Révision : les mots fragiles reviennent sous d'autres formes. */
export function buildReview(words: Word[], pool: Word[]): Exercise[] {
  const out: Exercise[] = [];
  if (words.length >= 3) out.push(match(words.slice(0, 5)));
  words.forEach((word, i) => {
    const variant = i % 3;
    if (variant === 0) out.push(choose(word, 'fr-en', pool));
    else if (variant === 1) out.push(listen(word, pool));
    else out.push(isSpellable(word) ? spell(word) : choose(word, 'en-fr', pool));
  });
  return out;
}

/** Mode « Pièges » : les pièges des villes débloquées, les plus ratés d'abord. */
export function buildTraps(traps: Trap[], weight: (t: Trap) => number, max = 8): Exercise[] {
  const chosen = shuffle(traps)
    .sort((a, b) => weight(b) - weight(a))
    .slice(0, max);
  return shuffle(chosen).map(trap);
}

/** Nombre de questions par ville dans le test de niveau (il faut tout réussir pour passer la ville). */
export const PLACEMENT_PER_CITY = 3;

/** Test de niveau : quelques questions par ville, dans l'ordre du voyage. */
export function buildPlacement(cities: City[]): Exercise[] {
  return cities.flatMap((city) => {
    const pool = cityWords(city);
    return sample(pool, PLACEMENT_PER_CITY).map((word, i) => ({
      ...(i % 2 === 0 ? choose(word, 'fr-en', pool) : listen(word, pool)),
      cityId: city.id,
    }));
  });
}

// ───────────── Correction ─────────────

export function checkAnswer(
  ex: Exercise,
  value: string | null,
): { correct: boolean; solution: string; tip?: string } {
  switch (ex.kind) {
    case 'choose':
      return { correct: value === ex.word.id, solution: ex.direction === 'en-fr' ? ex.word.fr : ex.word.en };
    case 'listen':
      return { correct: value === ex.word.id, solution: `${ex.word.emoji} ${ex.word.en}` };
    case 'match':
      return { correct: value === 'done', solution: '' };
    case 'spell':
      return { correct: norm(value ?? '') === norm(ex.word.en), solution: ex.word.en };
    case 'fill':
      return { correct: norm(value ?? '') === norm(ex.blank), solution: ex.sentence.en };
    case 'order':
      return { correct: norm(value ?? '') === norm(ex.answer.join(' ')), solution: ex.sentence.en };
    case 'dialogue':
      return { correct: value === String(ex.answer), solution: ex.replies[ex.answer] };
    case 'speak': {
      if (value === SPEAK_SKIP) return { correct: true, solution: '' };
      const { score, heard } = bestSpeechMatch(ex.text, (value ?? '').split('\n'));
      return { correct: score >= SPEECH_PASS, solution: ex.text, tip: heard ? `On a entendu : « ${heard} »` : undefined };
    }
    case 'trap':
      return { correct: value === String(ex.answer), solution: ex.options[ex.answer], tip: ex.trap.tip };
  }
}
