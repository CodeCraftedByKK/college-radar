'use client'

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import styles from './signup.module.css'

const EXAMS = ['JEE Main', 'JEE Advanced', 'VITEEE', 'MHT CET', 'COMEDK', 'KCET', 'WBJEE', 'BITSAT', 'SRMJEEE', 'AP EAMCET', 'TS EAMCET', 'Other']

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

export default function SignupPage() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [gender, setGender] = useState('')
  const [state, setState] = useState('')
  const [exams, setExams] = useState<string[]>([])
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function toggleExam(exam: string) {
    setExams((prev) => (prev.includes(exam) ? prev.filter((x) => x !== exam) : [...prev, exam]))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setMessage(null)

    if (exams.length === 0) {
      setError('Please select at least one exam.')
      return
    }

    setLoading(true)

    const supabase = createClient()
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=/`,
        data: { full_name: name.trim(), mobile, gender, state, exams },
      },
    })

    setLoading(false)

    if (signUpError) {
      setError(signUpError.message)
      return
    }

    setMessage('Check your email for the confirmation link to finish signing up.')
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create account</h1>
        <p className={styles.subtitle}>Sign up to start using College Radar.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.field}>
            Name
            <input className={styles.input} required autoComplete="name" value={name}
              onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
          </label>

          <label className={styles.field}>
            Mobile number
            <input className={styles.input} type="tel" required inputMode="numeric" maxLength={10}
              pattern="[6-9][0-9]{9}" title="Enter a 10-digit mobile number" autoComplete="tel-national"
              value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
              placeholder="10-digit number" />
          </label>

          <label className={`${styles.field} ${styles.full}`}>
            Gmail
            <input className={styles.input} type="email" required pattern=".+@gmail\.com"
              title="Enter a Gmail address" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value.toLowerCase())} placeholder="you@gmail.com" />
          </label>

          <label className={styles.field}>
            Gender
            <select className={styles.input} required value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="" disabled>Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </label>

          <label className={styles.field}>
            State
            <select className={styles.input} required value={state} onChange={(e) => setState(e.target.value)}>
              <option value="" disabled>Select</option>
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>

          <div className={`${styles.field} ${styles.full}`}>
            Exams appeared
            <details className={styles.dropdown}>
              <summary className={styles.input}>
                {exams.length ? exams.join(', ') : 'Select one or more exams'}
              </summary>
              <div className={styles.options}>
                {EXAMS.map((exam) => (
                  <label key={exam} className={styles.option}>
                    <input type="checkbox" checked={exams.includes(exam)} onChange={() => toggleExam(exam)} />
                    {exam}
                  </label>
                ))}
              </div>
            </details>
          </div>

          <label className={`${styles.field} ${styles.full}`}>
            Password
            <input className={styles.input} type="password" required minLength={6} autoComplete="new-password"
              value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
          </label>

          {error && <p className={`${styles.error} ${styles.full}`}>{error}</p>}
          {message && <p className={`${styles.success} ${styles.full}`}>{message}</p>}

          <button type="submit" disabled={loading} className={`${styles.button} ${styles.full}`}>
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className={styles.footer}>
          Already have an account?{' '}
          <Link href="/login" className={styles.link}>Sign in</Link>
        </p>
      </div>
    </main>
  )
}