// app/predict/config.ts
// To add a new exam later: add an entry to EXAMS and provide its cutoff rows.

import type { Category, ExamId, Gender, InstituteType } from "./types";

export interface ExamConfig {
  id: ExamId;
  label: string;
  counselling: string;
  /** Institute types shown as result filters for this exam */
  instituteTypes: InstituteType[];
  /** Does home state matter for this exam's seats? */
  usesHomeState: boolean;
  enabled: boolean;
}

export const EXAMS: ExamConfig[] = [
  {
    id: "jee-main",
    label: "JEE Main",
    counselling: "JoSAA",
    instituteTypes: ["NIT", "IIIT", "GFTI"],
    usesHomeState: true,
    enabled: true,
  },
  {
    id: "jee-advanced",
    label: "JEE Advanced",
    counselling: "JoSAA",
    instituteTypes: ["IIT"],
    usesHomeState: false,
    enabled: true,
  },
];

export const CATEGORIES: Category[] = ["OPEN", "GEN-EWS", "OBC-NCL", "SC", "ST"];
export const GENDERS: Gender[] = ["Gender-Neutral", "Female-only"];

export function rankLabel(category: Category): string {
  return category === "OPEN" ? "Common Rank List (CRL) rank" : `${category} category rank`;
}

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];