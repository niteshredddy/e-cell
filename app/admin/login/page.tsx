'use client'

import { useState, FormEvent } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    router.push('/admin')
    router.refresh()
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="logos-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: 16 }}>
          <Image src="/college-logo.jpg" alt="Sree Dattha Logo" width={45} height={45} style={{ objectFit: 'contain', background: '#fff', borderRadius: '50%', padding: '2px' }} />
          <Image src="/ecell-logo.jpg" alt="E-Cell Logo" width={120} height={45} style={{ objectFit: 'contain', background: '#fff', borderRadius: '4px', padding: '2px' }} />
        </div>
        <h1>Admin Login</h1>
        <p className="subtitle">Sign in to manage your E-Cell website.</p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="admin-form-group" style={{ marginBottom: 16 }}>
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ecell.org"
              required
            />
          </div>
          <div className="admin-form-group" style={{ marginBottom: 24 }}>
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="admin-btn primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
