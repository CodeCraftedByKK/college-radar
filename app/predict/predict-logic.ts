// app/predict/predict-logic.ts
// Pure functions, no React. Easy to test and tweak.

import type { Chance, CutoffRow, ExamId, PredictInput, PredictionResult } from "./types";

/**
 * These margins are NOT official JoSAA numbers, they are a starting guess.
 * ratio = student rank / closing rank
 *   ratio <= SAFE_MARGIN         -> Safe   (comfortably inside the closing rank)
 *   ratio <= 1                   -> Target (inside the closing rank, but close)
 *   ratio <= REACH_MARGIN        -> Reach  (slightly beyond the closing rank)
 *   otherwise                    -> not shown
 */
export const SAFE_MARGIN = 0.9;
export const REACH_MARGIN = 1.15;

function quotaApplies(row: CutoffRow, homeState: string | null): boolean {
  if (row.quota === "AI") return true;
  if (!homeState) return false;
  if (row.quota === "HS") return row.state === homeState;
  return row.state !== homeState; // "OS"
}

function classify(rank: number, closingRank: number): Chance | null {
  const ratio = rank / closingRank;
  if (ratio <= SAFE_MARGIN) return "Safe";
  if (ratio <= 1) return "Target";
  if (ratio <= REACH_MARGIN) return "Reach";
  return null;
}

export function predict(rows: CutoffRow[], input: PredictInput): PredictionResult[] {
  const best = new Map<string, PredictionResult>();

  for (const row of rows) {
    if (row.exam !== input.exam) continue;
    if (row.year !== input.year || row.round !== input.round) continue;
    if (row.category !== input.category) continue;
    if (row.pwd !== input.pwd) continue;
    // Female-only seats are open only to female candidates; neutral seats are open to all.
    if (row.gender === "Female-only" && input.gender !== "Female-only") continue;
    if (!quotaApplies(row, input.homeState)) continue;

    const chance = classify(input.rank, row.closingRank);
    if (!chance) continue;

    // One entry per institute + branch: keep the most favourable seat (highest closing rank).
    const key = `${row.institute}|${row.branch}`;
    const existing = best.get(key);
    if (!existing || row.closingRank > existing.row.closingRank) {
      best.set(key, { row, chance });
    }
  }

  return [...best.values()].sort((a, b) => a.row.closingRank - b.row.closingRank);
}

export function availableYearsAndRounds(rows: CutoffRow[], exam: ExamId) {
  const years = new Set<number>();
  const roundsByYear = new Map<number, Set<number>>();
  for (const r of rows) {
    if (r.exam !== exam) continue;
    years.add(r.year);
    if (!roundsByYear.has(r.year)) roundsByYear.set(r.year, new Set());
    roundsByYear.get(r.year)!.add(r.round);
  }
  const sortedYears = [...years].sort((a, b) => b - a);
  const rounds = (year: number) => [...(roundsByYear.get(year) ?? [])].sort((a, b) => a - b);
  return { years: sortedYears, rounds };
}