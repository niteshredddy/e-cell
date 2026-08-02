'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { ICON_NAMES, ProgramIcon } from '@/components/ProgramIcons'

interface Program {
  id: string
  title: string
  description: string
  icon: string
  sort_order: number
}

export default function AdminPrograms() {
  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Program | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', icon: 'workshop', sort_order: 0 })
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  const fetchPrograms = useCallback(async () => {
    const { data } = await supabase.from('programs').select('*').order('sort_order')
    setPrograms(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchPrograms() }, [fetchPrograms])

  function openNew() {
    setEditing(null)
    setForm({ title: '', description: '', icon: 'workshop', sort_order: programs.length })
    setShowForm(true)
  }

  function openEdit(p: Program) {
    setEditing(p)
    setForm({ title: p.title, description: p.description, icon: p.icon, sort_order: p.sort_order })
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    if (editing) {
      await supabase.from('programs').update(form).eq('id', editing.id)
    } else {
      await supabase.from('programs').insert(form)
    }
    setSaving(false)
    setShowForm(false)
    fetchPrograms()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this program?')) return
    await supabase.from('programs').delete().eq('id', id)
    fetchPrograms()
  }

  return (
    <>
      <div className="admin-header">
        <h1>Programs</h1>
        <button className="admin-btn primary" onClick={openNew}>+ Add Program</button>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : programs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🎯</div>
          <p>No programs yet. Add your first program.</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Icon</th>
                <th>Title</th>
                <th>Description</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((p) => (
                <tr key={p.id}>
                  <td style={{ width: 50 }}><ProgramIcon name={p.icon} /></td>
                  <td style={{ fontWeight: 600 }}>{p.title}</td>
                  <td style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description}</td>
                  <td>{p.sort_order}</td>
                  <td>
                    <div className="actions">
                      <button className="admin-btn small" onClick={() => openEdit(p)}>Edit</button>
                      <button className="admin-btn small danger" onClick={() => handleDelete(p.id)}>Delete</button>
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
            <h2>{editing ? 'Edit Program' : 'Add Program'}</h2>
            <div className="admin-form">
              <div className="admin-form-group">
                <label>Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Workshops"
                />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe this program..."
                />
              </div>
              <div className="admin-form-group">
                <label>Icon</label>
                <select
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                >
                  {ICON_NAMES.map((name) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
                <div style={{ marginTop: 8 }}>
                  <ProgramIcon name={form.icon} />
                </div>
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
