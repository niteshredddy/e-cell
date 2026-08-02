'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import ImageUpload from '@/components/admin/ImageUpload'

interface Startup {
  id: string
  name: string
  tagline: string | null
  sector: string
  description: string
  logo_url: string | null
  sort_order: number
}

const emptyForm = { name: '', tagline: '', sector: '', description: '', logo_url: '', sort_order: 0 }

export default function AdminStartups() {
  const [startups, setStartups] = useState<Startup[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Startup | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  const fetchStartups = useCallback(async () => {
    const { data } = await supabase.from('startups').select('*').order('sort_order')
    setStartups(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchStartups() }, [fetchStartups])

  function openNew() {
    setEditing(null)
    setForm({ ...emptyForm, sort_order: startups.length })
    setShowForm(true)
  }

  function openEdit(s: Startup) {
    setEditing(s)
    setForm({
      name: s.name,
      tagline: s.tagline || '',
      sector: s.sector,
      description: s.description,
      logo_url: s.logo_url || '',
      sort_order: s.sort_order,
    })
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    const payload = {
      name: form.name,
      tagline: form.tagline || null,
      sector: form.sector,
      description: form.description,
      logo_url: form.logo_url || null,
      sort_order: form.sort_order,
    }
    if (editing) {
      await supabase.from('startups').update(payload).eq('id', editing.id)
    } else {
      await supabase.from('startups').insert(payload)
    }
    setSaving(false)
    setShowForm(false)
    fetchStartups()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this startup?')) return
    await supabase.from('startups').delete().eq('id', id)
    fetchStartups()
  }

  return (
    <>
      <div className="admin-header">
        <h1>Startups</h1>
        <button className="admin-btn primary" onClick={openNew}>+ Add Startup</button>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : startups.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🚀</div>
          <p>No startups yet. Add your first startup spotlight.</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Logo</th>
                <th>Name</th>
                <th>Sector</th>
                <th>Tagline</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {startups.map((s) => (
                <tr key={s.id}>
                  <td>
                    {s.logo_url ? (
                      <img src={s.logo_url} alt={s.name} style={{ width: 40, height: 40, borderRadius: 4, objectFit: 'contain', background: 'var(--ink-3)', padding: 2 }} />
                    ) : (
                      <div style={{ width: 40, height: 40, borderRadius: 4, background: 'var(--ink-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🚀</div>
                    )}
                  </td>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td><span className="spot-tag">{s.sector}</span></td>
                  <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.tagline || '—'}</td>
                  <td>{s.sort_order}</td>
                  <td>
                    <div className="actions">
                      <button className="admin-btn small" onClick={() => openEdit(s)}>Edit</button>
                      <button className="admin-btn small danger" onClick={() => handleDelete(s.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="admin-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? 'Edit Startup' : 'Add Startup'}</h2>
            <div className="admin-form">
              <div className="admin-form-group">
                <label>Logo</label>
                <ImageUpload
                  bucket="startup-logos"
                  currentUrl={form.logo_url}
                  onUpload={(url) => setForm({ ...form, logo_url: url })}
                />
              </div>
              <div className="admin-form-group">
                <label>Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Startup name" />
              </div>
              <div className="admin-form-group">
                <label>Sector</label>
                <input value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} placeholder="e.g. AgriTech, EdTech, D2C" />
              </div>
              <div className="admin-form-group">
                <label>Tagline (optional)</label>
                <input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} placeholder="One-line description" />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Tell the story of this startup..." />
              </div>
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} />
              </div>
              <div className="admin-form-actions">
                <button className="admin-btn primary" onClick={handleSave} disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button className="admin-btn" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
