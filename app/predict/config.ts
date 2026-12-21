// app/predict/config.ts
// To switch on a counselling later: add its cutoff rows, then give it a `data` block.

import type { Category, ExamId, Gender, InstituteType } from "./types";

export interface CounsellingConfig {
  id: string;
  label: string;
  /** Present only when cutoff data exists. Without it, the option shows "Coming soon". */
  data?: {
    exam: ExamId;
    /** Institute types shown as result filters */
    instituteTypes: InstituteType[];
    /** Does home state matter for these seats? */
    usesHomeState: boolean;
  };
}

export interface ExamConfig {
  id: string;
  label: string;
  counsellings: CounsellingConfig[];
}

export const EXAMS: ExamConfig[] = [
  {
    id: "jee-main",
    label: "JEE Main",
    counsellings: [
      {
        id: "josaa",
        label: "JoSAA",
        data: { exam: "jee-main", instituteTypes: ["NIT", "IIIT", "GFTI"], usesHomeState: true },
      },
      { id: "csab", label: "CSAB" },
      { id: "uptac", label: "UPTAC (AKTU)" },
      { id: "ugeac", label: "UGEAC (Bihar)" },
      { id: "jac-delhi", label: "JAC Delhi" },
      { id: "reap", label: "REAP (Rajasthan)" },
      { id: "mp-dte", label: "MP DTE" },
    ],
  },
  {
    id: "jee-advanced",
    label: "JEE Advanced",
    counsellings: [
      {
        id: "josaa",
        label: "JoSAA",
        data: { exam: "jee-advanced", instituteTypes: ["IIT"], usesHomeState: false },
      },
    ],
  },
  { id: "mht-cet", label: "MHT CET", counsellings: [{ id: "mh-cap", label: "Maharashtra CAP" }] },
  { id: "kcet", label: "KCET", counsellings: [{ id: "kea", label: "KEA" }] },
  { id: "comedk", label: "COMEDK", counsellings: [{ id: "comedk", label: "COMEDK" }] },
  { id: "viteee", label: "VITEEE", counsellings: [{ id: "vit", label: "VIT counselling" }] },
  { id: "wbjee", label: "WBJEE", counsellings: [{ id: "wbjee", label: "WBJEE counselling" }] },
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