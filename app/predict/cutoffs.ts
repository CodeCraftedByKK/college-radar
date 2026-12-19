// app/predict/cutoffs.ts
//
// !!! SAMPLE DATA ONLY !!!
// The rank numbers below are made-up placeholders so the page has something to render.
// They are NOT real JoSAA cutoffs. Replace getCutoffs() with a loader for your real file.

import type { CutoffRow } from "./types";

export const USING_SAMPLE_DATA = true;

const base = { year: 2025, round: 6, pwd: false, gender: "Gender-Neutral" as const };

const SAMPLE: CutoffRow[] = [
  // JEE Advanced (IITs)
  { ...base, exam: "jee-advanced", institute: "IIT Bombay", instituteType: "IIT", state: "Maharashtra", branch: "Computer Science and Engineering", quota: "AI", category: "OPEN", openingRank: 1, closingRank: 70 },
  { ...base, exam: "jee-advanced", institute: "IIT Guwahati", instituteType: "IIT", state: "Assam", branch: "Computer Science and Engineering", quota: "AI", category: "OPEN", openingRank: 400, closingRank: 900 },
  { ...base, exam: "jee-advanced", institute: "IIT Guwahati", instituteType: "IIT", state: "Assam", branch: "Mechanical Engineering", quota: "AI", category: "OPEN", openingRank: 3500, closingRank: 6500 },
  { ...base, exam: "jee-advanced", institute: "IIT Patna", instituteType: "IIT", state: "Bihar", branch: "Electrical Engineering", quota: "AI", category: "OPEN", openingRank: 4000, closingRank: 7500 },

  // JEE Main (NITs / IIITs)
  { ...base, exam: "jee-main", institute: "NIT Patna", instituteType: "NIT", state: "Bihar", branch: "Computer Science and Engineering", quota: "HS", category: "OPEN", openingRank: 9000, closingRank: 16000 },
  { ...base, exam: "jee-main", institute: "NIT Patna", instituteType: "NIT", state: "Bihar", branch: "Computer Science and Engineering", quota: "OS", category: "OPEN", openingRank: 11000, closingRank: 19000 },
  { ...base, exam: "jee-main", institute: "NIT Patna", instituteType: "NIT", state: "Bihar", branch: "Civil Engineering", quota: "OS", category: "OPEN", openingRank: 40000, closingRank: 62000 },
  { ...base, exam: "jee-main", institute: "NIT Silchar", instituteType: "NIT", state: "Assam", branch: "Electronics and Communication Engineering", quota: "OS", category: "OPEN", openingRank: 24000, closingRank: 34000 },
  { ...base, exam: "jee-main", institute: "NIT Silchar", instituteType: "NIT", state: "Assam", branch: "Mechanical Engineering", quota: "HS", category: "OPEN", openingRank: 42000, closingRank: 70000 },
  { ...base, exam: "jee-main", institute: "IIIT Guwahati", instituteType: "IIIT", state: "Assam", branch: "Computer Science and Engineering", quota: "AI", category: "OPEN", openingRank: 14000, closingRank: 22000 },
  { ...base, exam: "jee-main", institute: "NIT Patna", instituteType: "NIT", state: "Bihar", branch: "Computer Science and Engineering", quota: "OS", category: "OBC-NCL", openingRank: 3500, closingRank: 6000 },
];

/** Swap this for your real data source (a JSON import, fetch to an API route, etc.). */
export function getCutoffs(): CutoffRow[] {
  return SAMPLE;
}