// app/predict/types.ts

export type ExamId = "jee-main" | "jee-advanced";
export type InstituteType = "IIT" | "NIT" | "IIIT" | "GFTI";
export type Quota = "AI" | "HS" | "OS";
export type Category = "OPEN" | "GEN-EWS" | "OBC-NCL" | "SC" | "ST";
export type Gender = "Gender-Neutral" | "Female-only";
export type Chance = "Safe" | "Target" | "Reach";

/** One row of the JoSAA cutoff data. Map your real file's columns to these fields. */
export interface CutoffRow {
  exam: ExamId;
  year: number;
  round: number;
  institute: string;
  instituteType: InstituteType;
  /** State where the college is located (used for Home State / Other State quota) */
  state: string;
  branch: string;
  quota: Quota;
  category: Category;
  gender: Gender;
  pwd: boolean;
  openingRank: number;
  closingRank: number;
}

export interface PredictInput {
  exam: ExamId;
  rank: number;
  category: Category;
  gender: Gender;
  pwd: boolean;
  /** Required for JEE Main, ignored for JEE Advanced */
  homeState: string | null;
  year: number;
  round: number;
}

export interface PredictionResult {
  row: CutoffRow;
  chance: Chance;
}