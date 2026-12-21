// app/predict/load-cutoffs.ts
// Loads cutoff rows from Supabase and converts them into the CutoffRow shape
// that predict-logic.ts already understands.

import { createClient } from "../../lib/supabase/client";
import type { Category, CutoffRow, ExamId, InstituteType, Quota } from "./types";

// Row exactly as it is stored in the Supabase "cutoffs" table
type DbRow = {
  id: number;
  institute: string;
  program: string;
  quota: string;
  seat_type: string;
  gender: string;
  opening_rank: number;
  closing_rank: number;
  year: number;
  round: number;
  institute_type: string;
  exam: string;
  state: string | null;
};

// Database text -> the ids used in the code
const EXAM_IDS: Record<string, ExamId> = {
  "JEE Main": "jee-main",
  "JEE Advanced": "jee-advanced",
};

const PAGE_SIZE = 1000; // Supabase returns at most 1000 rows per request

function toCutoffRow(r: DbRow): CutoffRow | null {
  const exam = EXAM_IDS[r.exam];
  if (!exam) return null; // unknown exam name, skip the row

  // "OPEN (PwD)" -> category "OPEN" + pwd true
  const pwd = /\(PwD\)\s*$/i.test(r.seat_type);
  const base = r.seat_type.replace(/\s*\(PwD\)\s*$/i, "").trim();
  const category = (base === "EWS" ? "GEN-EWS" : base) as Category;

  return {
    exam,
    year: Number(r.year),
    round: Number(r.round),
    institute: r.institute,
    instituteType: r.institute_type as InstituteType,
    state: r.state ?? "",
    branch: r.program,
    quota: r.quota as Quota,
    category,
    // "Female-only (including Supernumerary)" -> "Female-only"
    gender: r.gender.startsWith("Female-only") ? "Female-only" : "Gender-Neutral",
    pwd,
    openingRank: Number(r.opening_rank),
    closingRank: Number(r.closing_rank),
  };
}

export async function fetchAllCutoffs(): Promise<CutoffRow[]> {
  const supabase = createClient();
  const rows: CutoffRow[] = [];

  // Fetch in pages of 1000 until there is nothing left
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("cutoffs")
      .select("*")
      .order("id")
      .range(from, from + PAGE_SIZE - 1);

    if (error) throw error;

    for (const r of (data ?? []) as DbRow[]) {
      const row = toCutoffRow(r);
      if (row) rows.push(row);
    }

    if (!data || data.length < PAGE_SIZE) break;
  }

  return rows;
}