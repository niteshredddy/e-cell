'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Stat {
  id: string
  label: string
  value: string
  sort_order: number
}

export default function AdminStats() {
  const [stats, setStats] = useState<Stat[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Stat | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ label: '', value: '', sort_order: 0 })
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  const fetchStats = useCallback(async () => {
    const { data } = await supabase.from('stats').select('*').order('sort_order')
    setStats(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchStats() }, [fetchStats])

  function openNew() {
    setEditing(null)
    setForm({ label: '', value: '', sort_order: stats.length })
    setShowForm(true)
  }

  function openEdit(s: Stat) {
    setEditing(s)
    setForm({ label: s.label, value: s.value, sort_order: s.sort_order })
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    if (editing) {
      await supabase.from('stats').update(form).eq('id', editing.id)
    } else {
      await supabase.from('stats').insert(form)
    }
    setSaving(false)
    setShowForm(false)
    fetchStats()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this stat?')) return
    await supabase.from('stats').delete().eq('id', id)
    fetchStats()
  }

  return (
    <>
      <div className="admin-header">
        <h1>Stats</h1>
        <button className="admin-btn primary" onClick={openNew}>+ Add Stat</button>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : stats.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <p>No stats yet. Add your first stat.</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Value</th>
                <th>Label</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s) => (
                <tr key={s.id}>
                  <td style={{ color: 'var(--spark)', fontWeight: 600 }}>{s.value}</td>
                  <td>{s.label}</td>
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
            <h2>{editing ? 'Edit Stat' : 'Add Stat'}</h2>
            <div className="admin-form">
              <div className="admin-form-group">
                <label>Display Value</label>
                <input
                  value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                  placeholder="e.g. 120+"
                />
              </div>
              <div className="admin-form-group">
                <label>Label</label>
                <input
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })}
                  placeholder="e.g. Startups Incubated"
                />
              </div>
              <div className="admin-form-group">
                <label>Sort Order</label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })}
                />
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
