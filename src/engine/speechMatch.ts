/**
 * Correction tolérante de l'oral : on compare les mots attendus à ce que la reconnaissance a compris.
 * Les petites différences (accent, terminaison, contraction) sont acceptées.
 */

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
  "we're": 'we are', "they're": 'they are', "that's": 'that is', "what's": 'what is',
  "where's": 'where is', "let's": 'let us', "don't": 'do not', "doesn't": 'does not',
  "didn't": 'did not', "can't": 'can not', "cannot": 'can not', "won't": 'will not',
  "isn't": 'is not', "aren't": 'are not', "i'll": 'i will', "i've": 'i have', "i'd": 'i would',
};

const NUMBERS: Record<string, string> = {
  '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six',
  '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten', '20': 'twenty',
};

/** Mots normalisés : minuscules, sans ponctuation, contractions développées, chiffres en lettres. */
export function speechWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((w) => (CONTRACTIONS[w] ?? NUMBERS[w] ?? w.replace(/'/g, '')).split(' '));
}

function distance(a: string, b: string): number {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

/** Deux mots « se ressemblent assez » (une lettre d'écart pour les mots de 4 lettres et plus). */
const close = (a: string, b: string) => a === b || (a.length >= 4 && b.length >= 4 && distance(a, b) <= 1);

/** Pour chaque mot attendu : a-t-il été entendu ? (plus longue sous-suite commune, mots dans l'ordre) */
export function heardWords(expected: string[], heard: string[]): boolean[] {
  const n = expected.length;
  const m = heard.length;
  const L = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] = close(expected[i], heard[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ok = new Array<boolean>(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (close(expected[i], heard[j]) && L[i][j] === L[i + 1][j + 1] + 1) {
      ok[i] = true;
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  return ok;
}

export const SPEECH_PASS = 0.75;

/** Meilleur score (0 à 1) parmi les propositions de la reconnaissance vocale. */
export function bestSpeechMatch(target: string, alternatives: string[]): { score: number; heard: string; ok: boolean[] } {
  const expected = speechWords(target);
  let best = { score: 0, heard: alternatives[0] ?? '', ok: expected.map(() => false) };
  for (const alt of alternatives) {
    const ok = heardWords(expected, speechWords(alt));
    const score = ok.filter(Boolean).length / Math.max(1, expected.length);
    if (score > best.score) best = { score, heard: alt, ok };
  }
  return best;
}
