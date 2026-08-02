'use client'

import { useState, FormEvent } from 'react'
import { createClient } from '@/lib/supabase/client'

interface FormErrors {
  full_name?: string
  email?: string
  department?: string
  year?: string
}

export default function JoinForm() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    department: '',
    year: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function validate(): boolean {
    const newErrors: FormErrors = {}

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required'
    }

    if (!formData.year.trim()) {
      newErrors.year = 'Year is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setSubmitError('')

    try {
      const supabase = createClient()
      const { error } = await supabase.from('applications').insert({
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        department: formData.department.trim(),
        year: formData.year.trim(),
        message: formData.message.trim() || null,
      })

      if (error) throw error
      setSubmitted(true)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setSubmitError(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="join">
      <div className="cta">
        {submitted ? (
          <div className="form-success">
            <h3>Application submitted! 🎉</h3>
            <p>We&apos;ll be in touch soon. Keep building in the meantime.</p>
          </div>
        ) : (
          <>
            <h2>Have an idea? Bring it to us rough.</h2>
            <p>
              Membership is open to every student, every department, every year. No experience required —
              just curiosity and a willingness to build.
            </p>

            {submitError && (
              <div style={{ color: '#d32f2f', fontSize: 14, marginBottom: 20, maxWidth: '46ch', margin: '0 auto 20px' }}>
                {submitError}
              </div>
            )}

            <form className="join-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="full_name">Full Name *</label>
                  <input
                    id="full_name"
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Your name"
                  />
                  {errors.full_name && <span className="error-text">{errors.full_name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@college.edu"
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="department">Department *</label>
                  <input
                    id="department"
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="e.g. Computer Science"
                  />
                  {errors.department && <span className="error-text">{errors.department}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="year">Year *</label>
                  <select
                    id="year"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  >
                    <option value="">Select year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="PG">PG</option>
                  </select>
                  {errors.year && <span className="error-text">{errors.year}</span>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Why do you want to join? (optional)</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your idea or what excites you about entrepreneurship..."
                />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
                {submitting ? 'Submitting...' : 'Apply to Join →'}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}
