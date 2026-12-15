import type { Word, WordStats } from '../types';

/** Poids d'un mot : plus il y a d'erreurs, plus il revient souvent. */
export function getWordWeight(stats?: WordStats): number {
  if (!stats) return 1;
  return Math.max(1, 1 + stats.errorCount * 2.5 - stats.successCount * 0.5);
}

/** Un mot est « fragile » quand les erreurs pèsent encore plus que les réussites. */
export const isWeakWord = (stats?: WordStats): boolean => getWordWeight(stats) > 1.5;

/** Choisit les mots à réviser en priorité : les plus fragiles, puis les plus anciens. */
export function selectForReview(words: Word[], stats: Record<string, WordStats>, max = 6): Word[] {
  return [...words]
    .sort((a, b) => {
      const diff = getWordWeight(stats[b.id]) - getWordWeight(stats[a.id]);
      if (diff !== 0) return diff;
      return (stats[a.id]?.lastReviewed ?? 0) - (stats[b.id]?.lastReviewed ?? 0);
    })
    .slice(0, max);
}
