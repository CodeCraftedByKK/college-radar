// app/predict/page.tsx
"use client";

import { useMemo, useState } from "react";
import styles from "./predict.module.css";
import { CATEGORIES, EXAMS, GENDERS, INDIAN_STATES, rankLabel } from "./config";
import { getCutoffs, USING_SAMPLE_DATA } from "./cutoffs";
import { availableYearsAndRounds, predict } from "./predict-logic";
import type { Category, Chance, ExamId, Gender, InstituteType, PredictInput } from "./types";

const ALL_CUTOFFS = getCutoffs();
const CHANCES: Chance[] = ["Safe", "Target", "Reach"];

export default function PredictPage() {
  // ---- form state ----
  const [examId, setExamId] = useState<ExamId>("jee-main");
  const [category, setCategory] = useState<Category>("OPEN");
  const [gender, setGender] = useState<Gender>("Gender-Neutral");
  const [pwd, setPwd] = useState(false);
  const [homeState, setHomeState] = useState("");
  const [rankText, setRankText] = useState("");
  const [year, setYear] = useState<number | null>(null);
  const [round, setRound] = useState<number | null>(null);
  const [error, setError] = useState("");

  // ---- submitted query + result filters ----
  const [submitted, setSubmitted] = useState<PredictInput | null>(null);
  const [typeFilter, setTypeFilter] = useState<InstituteType[]>([]);
  const [chanceFilter, setChanceFilter] = useState<Chance[]>([]);
  const [branchFilter, setBranchFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  const exam = EXAMS.find((e) => e.id === examId)!;
  const { years, rounds } = useMemo(() => availableYearsAndRounds(ALL_CUTOFFS, examId), [examId]);
  const activeYear = year && years.includes(year) ? year : years[0];
  const roundOptions = activeYear ? rounds(activeYear) : [];
  const activeRound = round && roundOptions.includes(round) ? round : roundOptions[roundOptions.length - 1];

  function onExamChange(id: ExamId) {
    setExamId(id);
    setYear(null);
    setRound(null);
    setSubmitted(null);
    setError("");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const rank = Number(rankText);
    if (!Number.isInteger(rank) || rank < 1) return setError("Enter a valid rank (a whole number, 1 or more).");
    if (exam.usesHomeState && !homeState) return setError("Select your home state.");
    if (!activeYear || !activeRound) return setError("No cutoff data is available for this exam yet.");
    setError("");
    setTypeFilter([]);
    setChanceFilter([]);
    setBranchFilter("");
    setStateFilter("");
    setSubmitted({
      exam: examId,
      rank,
      category,
      gender,
      pwd,
      homeState: exam.usesHomeState ? homeState : null,
      year: activeYear,
      round: activeRound,
    });
  }

  const results = useMemo(() => (submitted ? predict(ALL_CUTOFFS, submitted) : []), [submitted]);

  const branches = useMemo(() => [...new Set(results.map((r) => r.row.branch))].sort(), [results]);
  const states = useMemo(() => [...new Set(results.map((r) => r.row.state))].sort(), [results]);

  const filtered = results.filter(
    ({ row, chance }) =>
      (typeFilter.length === 0 || typeFilter.includes(row.instituteType)) &&
      (chanceFilter.length === 0 || chanceFilter.includes(chance)) &&
      (!branchFilter || row.branch === branchFilter) &&
      (!stateFilter || row.state === stateFilter)
  );

  const toggle = <T,>(list: T[], value: T, set: (v: T[]) => void) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <h1>Predict my college</h1>
        <p>Enter your rank and see which colleges and branches are Safe, Target or Reach for you.</p>
        {USING_SAMPLE_DATA && (
          <p className={styles.sampleBanner}>
            Showing sample data with placeholder ranks. These are not real cutoffs.
          </p>
        )}
      </header>

      <div className={styles.layout}>
        {/* ---------------- FORM ---------------- */}
        <form className={styles.card} onSubmit={onSubmit}>
          <div className={styles.field}>
            <span className={styles.label}>Exam</span>
            <div className={styles.segment}>
              {EXAMS.map((ex) => (
                <button
                  type="button"
                  key={ex.id}
                  disabled={!ex.enabled}
                  className={ex.id === examId ? styles.segActive : styles.seg}
                  onClick={() => onExamChange(ex.id)}
                >
                  {ex.label}
                </button>
              ))}
            </div>
            <span className={styles.hint}>Counselling: {exam.counselling}</span>
          </div>

          <label className={styles.field}>
            <span className={styles.label}>Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>{rankLabel(category)}</span>
            <input
              inputMode="numeric"
              placeholder="e.g. 12500"
              value={rankText}
              onChange={(e) => setRankText(e.target.value.replace(/\D/g, ""))}
            />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Gender</span>
            <select value={gender} onChange={(e) => setGender(e.target.value as Gender)}>
              {GENDERS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>

          {exam.usesHomeState && (
            <label className={styles.field}>
              <span className={styles.label}>Home state</span>
              <select value={homeState} onChange={(e) => setHomeState(e.target.value)}>
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          )}

          <label className={styles.check}>
            <input type="checkbox" checked={pwd} onChange={(e) => setPwd(e.target.checked)} />
            I am a PwD candidate
          </label>

          <div className={styles.twoCol}>
            <label className={styles.field}>
              <span className={styles.label}>Year</span>
              <select value={activeYear ?? ""} onChange={(e) => { setYear(Number(e.target.value)); setRound(null); }}>
                {years.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Round</span>
              <select value={activeRound ?? ""} onChange={(e) => setRound(Number(e.target.value))}>
                {roundOptions.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
          </div>

          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.primary}>
            Predict my college
          </button>
        </form>

        {/* ---------------- RESULTS ---------------- */}
        <section className={styles.results}>
          {!submitted ? (
            <div className={styles.empty}>Fill in the form to see your Safe, Target and Reach colleges.</div>
          ) : (
            <>
              <div className={styles.filters}>
                <div className={styles.chips}>
                  {exam.instituteTypes.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={typeFilter.includes(t) ? styles.chipOn : styles.chip}
                      onClick={() => toggle(typeFilter, t, setTypeFilter)}
                    >
                      {t}
                    </button>
                  ))}
                  <span className={styles.divider} />
                  {CHANCES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={chanceFilter.includes(c) ? styles.chipOn : styles.chip}
                      onClick={() => toggle(chanceFilter, c, setChanceFilter)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className={styles.twoCol}>
                  <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
                    <option value="">All branches</option>
                    {branches.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                  <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
                    <option value="">All states</option>
                    {states.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <p className={styles.hint}>
                  {filtered.length} of {results.length} options · {submitted.year}, round {submitted.round}
                </p>
              </div>

              {results.length === 0 && (
                <div className={styles.empty}>
                  No matches for this rank and category in the data. Check the rank, category and round, or try an earlier round.
                </div>
              )}

              {CHANCES.map((chance) => {
                const group = filtered.filter((r) => r.chance === chance);
                if (group.length === 0) return null;
                return (
                  <div key={chance} className={styles.group}>
                    <h2 className={styles[`h${chance}` as "hSafe"]}>
                      {chance} <span>{group.length}</span>
                    </h2>
                    {group.map(({ row }) => (
                      <article key={`${row.institute}|${row.branch}`} className={styles.item}>
                        <div>
                          <strong>{row.institute}</strong>
                          <div className={styles.sub}>
                            {row.branch} · {row.state}
                          </div>
                        </div>
                        <div className={styles.right}>
                          <span className={styles.badge}>{row.instituteType}</span>
                          <div className={styles.sub}>
                            {row.openingRank.toLocaleString("en-IN")} – {row.closingRank.toLocaleString("en-IN")}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                );
              })}
            </>
          )}
        </section>
      </div>
    </main>
  );
}