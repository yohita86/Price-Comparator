import stringSimilarity from 'string-similarity';
import { ParsedRow, normalizeForMatch } from './parse.service';

export enum MatchType {
  EXACT = 'EXACT',
  FUZZY = 'FUZZY',
  NONE = 'NONE',
}

export interface ComparisonMatch {
  base: ParsedRow;
  target: ParsedRow | null;
  matchType: MatchType;
  score: number;
}

export function compareRows(
  baseRows: ParsedRow[],
  targetRows: ParsedRow[],
  threshold = 0.80,
): ComparisonMatch[] {
  const results: ComparisonMatch[] = [];

  const targetSignatures = targetRows.map((r) => ({
    row: r,
    sig: normalizeForMatch(r),
  }));

  for (const base of baseRows) {
    const baseSig = normalizeForMatch(base);
    if (!baseSig) {
      results.push({ base, target: null, matchType: MatchType.NONE, score: 0 });
      continue;
    }

    let bestScore = 0;
    let bestTarget: ParsedRow | null = null;

    for (const target of targetSignatures) {
      const score = stringSimilarity.compareTwoStrings(baseSig, target.sig);
      if (score > bestScore) {
        bestScore = score;
        bestTarget = target.row;
      }
    }

    if (bestScore === 1) {
      results.push({ base, target: bestTarget, matchType: MatchType.EXACT, score: 1 });
    } else if (bestScore >= threshold) {
      results.push({ base, target: bestTarget, matchType: MatchType.FUZZY, score: Number(bestScore.toFixed(4)) });
    } else {
      results.push({ base, target: null, matchType: MatchType.NONE, score: Number(bestScore.toFixed(4)) });
    }
  }

  return results;
}
