// app/predict/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./predict.module.css";
import { CATEGORIES, EXAMS, GENDERS, INDIAN_STATES, rankLabel } from "./config";
import { fetchAllCutoffs } from "./load-cutoffs";
import { availableYearsAndRounds, predict } from "./predict-logic";
import type { Category, Chance, CutoffRow, Gender, InstituteType, PredictInput } from "./types";

const CHANCES: Chance[] = ["Safe", "Target", "Reach"];

export default function PredictPage() {
  // ---- cutoffs from Supabase ----
  const [allCutoffs, setAllCutoffs] = useState<CutoffRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    fetchAllCutoffs()
      .then(setAllCutoffs)
      .catch((e) => setLoadError(e.message ?? "Could not load cutoffs."))
      .finally(() => setLoading(false));
  }, []);

  // ---- form state ----
  const [examKey, setExamKey] = useState(EXAMS[0].id);
  const [counsellingId, setCounsellingId] = useState(EXAMS[0].counsellings[0].id);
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

  const exam = EXAMS.find((e) => e.id === examKey)!;
  const counselling = exam.counsellings.find((c) => c.id === counsellingId)!;
  const data = counselling.data;
  const examId = data?.exam ?? "jee-main";
  const { years, rounds } = useMemo(() => availableYearsAndRounds(allCutoffs, examId), [allCutoffs, examId]);
  const activeYear = !data ? undefined : year && years.includes(year) ? year : years[0];
  const roundOptions = activeYear ? rounds(activeYear) : [];
  const activeRound = round && roundOptions.includes(round) ? round : roundOptions[roundOptions.length - 1];

  function resetQuery() {
    setYear(null);
    setRound(null);
    setSubmitted(null);
    setError("");
  }

  function onExamChange(id: string) {
    setExamKey(id);
    setCounsellingId(EXAMS.find((e) => e.id === id)!.counsellings[0].id);
    resetQuery();
  }

  function onCounsellingChange(id: string) {
    setCounsellingId(id);
    resetQuery();
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!data) return;
    const rank = Number(rankText);
    if (!Number.isInteger(rank) || rank < 1) return setError("Enter a valid rank (a whole number, 1 or more).");
    if (data.usesHomeState && !homeState) return setError("Select your home state.");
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
      homeState: data.usesHomeState ? homeState : null,
      year: activeYear,
      round: activeRound,
    });
  }

  const results = useMemo(() => (submitted ? predict(allCutoffs, submitted) : []), [allCutoffs, submitted]);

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
        {loading && <p className={styles.hint}>Loading cutoffs…</p>}
        {loadError && <p className={styles.error}>{loadError}</p>}
      </header>

      <div className={styles.layout}>
        {/* ---------------- FORM ---------------- */}
        <form className={styles.card} onSubmit={onSubmit}>
          <label className={styles.field}>
            <span className={styles.label}>Exam</span>
            <select value={examKey} onChange={(e) => onExamChange(e.target.value)}>
              {EXAMS.map((ex) => (
                <option key={ex.id} value={ex.id}>{ex.label}</option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Counselling</span>
            <select value={counsellingId} onChange={(e) => onCounsellingChange(e.target.value)}>
              {exam.counsellings.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.data ? c.label : `${c.label} (Coming soon)`}
                </option>
              ))}
            </select>
          </label>

          {data ? (
            <>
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

            {data?.usesHomeState && (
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

            </>
          ) : (
            <p className={styles.hint}>Cutoffs for {counselling.label} are coming soon.</p>
          )}

          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.primary} disabled={!data || loading}>
            {data ? "Predict my college" : "Coming soon"}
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
                  {data?.instituteTypes.map((t) => (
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