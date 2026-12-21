"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import Header from "../components/header";
import Footer from "../components/footer";
import styles from "../signup/signup.module.css";

const EXAMS = ["JEE Main", "JEE Advanced", "VITEEE", "MHT CET", "COMEDK", "KCET", "WBJEE", "BITSAT", "SRMJEEE", "AP EAMCET", "TS EAMCET", "Other"];

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ full_name: "", mobile: "", gender: "", state: "", exams: [] as string[] });

  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => {
        setUser(data.user);
        setLoading(false);
        if (!data.user) router.replace("/login?next=/profile");
      });
  }, [router]);

  function startEdit() {
    const m = user?.user_metadata ?? {};
    setForm({
      full_name: m.full_name ?? "",
      mobile: m.mobile ?? "",
      gender: m.gender ?? "",
      state: m.state ?? "",
      exams: Array.isArray(m.exams) ? m.exams : [],
    });
    setError("");
    setEditing(true);
  }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const { data, error: saveError } = await createClient().auth.updateUser({
      data: { ...form, full_name: form.full_name.trim() },
    });
    setSaving(false);
    if (saveError) return setError(saveError.message);
    setUser(data.user);
    setEditing(false);
  }

  function toggleExam(exam: string) {
    setForm((f) => ({
      ...f,
      exams: f.exams.includes(exam) ? f.exams.filter((x) => x !== exam) : [...f.exams, exam],
    }));
  }

  async function signOut() {
    setError("");
    const { error: signOutError } = await createClient().auth.signOut();
    if (signOutError) return setError(signOutError.message);
    router.replace("/");
    router.refresh();
  }

  const info = user?.user_metadata ?? {};
  const rows: [string, string | undefined][] = [
    ["Email", user?.email],
    ["Mobile number", info.mobile],
    ["Gender", info.gender],
    ["State", info.state],
    ["Exams appeared", Array.isArray(info.exams) ? info.exams.join(", ") : undefined],
  ];

  return (
    <>
      <Header />
      <main className={styles.container}>
        <div className={styles.card}>
          {loading || !user ? (
            <p className={styles.subtitle}>Loading your profile...</p>
          ) : editing ? (
            <form onSubmit={save} className={styles.form}>
              <h1 className={`${styles.title} ${styles.full}`}>Edit profile</h1>

              <label className={`${styles.field} ${styles.full}`}>
                Name
                <input className={styles.input} required autoComplete="name" value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </label>

              <label className={`${styles.field} ${styles.full}`}>
                Mobile number
                <input className={styles.input} type="tel" inputMode="numeric" maxLength={10}
                  pattern="[6-9][0-9]{9}" title="Enter a 10-digit mobile number" value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, "") })} />
              </label>

              <label className={styles.field}>
                Gender
                <select className={styles.input} value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </label>

              <label className={styles.field}>
                State
                <select className={styles.input} value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}>
                  <option value="">Select</option>
                  {STATES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>

              <div className={`${styles.field} ${styles.full}`}>
                Exams appeared
                <div className={styles.options}>
                  {EXAMS.map((exam) => (
                    <label key={exam} className={styles.option}>
                      <input type="checkbox" checked={form.exams.includes(exam)} onChange={() => toggleExam(exam)} />
                      {exam}
                    </label>
                  ))}
                </div>
              </div>

              {error && <p className={`${styles.error} ${styles.full}`}>{error}</p>}

              <button type="submit" disabled={saving} className={styles.button}>
                {saving ? "Saving..." : "Save"}
              </button>
              <button type="button" disabled={saving} className={styles.button}
                onClick={() => { setEditing(false); setError(""); }}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <h1 className={styles.title}>{info.full_name || "My profile"}</h1>
              <p className={styles.subtitle}>Your College Radar account</p>

              <dl>
                {rows.map(([label, value]) => (
                  <div key={label} style={{ padding: "12px 0", borderBottom: "1px solid #e8e8e8" }}>
                    <dt style={{ fontSize: 13, color: "#6b7280" }}>{label}</dt>
                    <dd style={{ margin: "4px 0 0", fontWeight: 600, overflowWrap: "anywhere" }}>
                      {value || "Not added"}
                    </dd>
                  </div>
                ))}
              </dl>

              {error && <p className={styles.error}>{error}</p>}
              <button type="button" onClick={startEdit} className={styles.button} style={{ width: "100%", marginBottom: 10 }}>
                Edit profile
              </button>
              <button type="button" onClick={signOut} className={styles.button} style={{ width: "100%" }}>
                Sign out
              </button>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}