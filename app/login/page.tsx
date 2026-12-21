'use client'

import { useState, FormEvent, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import styles from '../signup/signup.module.css'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const supabase = createClient()
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })

    if (signInError) {
      setLoading(false)
      setError(signInError.message)
      return
    }

    const next = searchParams.get('next')
    const safe = next && next.startsWith('/') && !next.startsWith('//')
    router.replace(safe ? next : '/')
    router.refresh()
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to continue to College Radar.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={`${styles.field} ${styles.full}`}>
            Gmail
            <input className={styles.input} type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com" />
          </label>

          <label className={`${styles.field} ${styles.full}`}>
            Password
            <input className={styles.input} type="password" required autoComplete="current-password"
              value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />
          </label>

          {error && <p className={`${styles.error} ${styles.full}`}>{error}</p>}

          <button type="submit" disabled={loading} className={`${styles.button} ${styles.full}`}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className={styles.footer}>
          New to College Radar?{' '}
          <Link href="/signup" className={styles.link}>Create account</Link>
        </p>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  )
}