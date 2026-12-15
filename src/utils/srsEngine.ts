import type { Word, WordStats } from '../types/game';

/**
 * Calcule le poids d'un mot : plus il y a d'erreurs, plus le poids est élevé.
 */
export function getWordWeight(stats?: WordStats): number {
  if (!stats) return 1;
  const errorWeight = stats.errorCount * 2.5;
  const successPenalty = stats.successCount * 0.5;
  return Math.max(1, 1 + errorWeight - successPenalty);
}

/** Un mot est « fragile » quand les erreurs pèsent encore plus que les réussites. */
export function isWeakWord(stats?: WordStats): boolean {
  return getWordWeight(stats) > 1.5;
}

/**
 * Sélectionne les mots en donnant la priorité aux mots avec un fort taux d'erreur.
 */
export function selectWordsWithSRS(
  words: Word[],
  statsMap: Record<string, WordStats>,
  maxWords: number = 6,
): Word[] {
  if (words.length <= maxWords) return words;

  return words
    .map((word) => ({ word, weight: getWordWeight(statsMap[word.id]) }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, maxWords)
    .map((w) => w.word);
}
