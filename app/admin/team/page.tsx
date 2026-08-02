'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import ImageUpload from '@/components/admin/ImageUpload'

interface TeamMember {
  id: string
  name: string
  role: string
  photo_url: string | null
  linkedin_url: string | null
  instagram_url: string | null
  sort_order: number
}

const emptyForm = { name: '', role: '', photo_url: '', linkedin_url: '', instagram_url: '', sort_order: 0 }

export default function AdminTeam() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<TeamMember | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  const fetchMembers = useCallback(async () => {
    const { data } = await supabase.from('team_members').select('*').order('sort_order')
    setMembers(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchMembers() }, [fetchMembers])

  function openNew() {
    setEditing(null)
    setForm({ ...emptyForm, sort_order: members.length })
    setShowForm(true)
  }

  function openEdit(m: TeamMember) {
    setEditing(m)
    setForm({
      name: m.name,
      role: m.role,
      photo_url: m.photo_url || '',
      linkedin_url: m.linkedin_url || '',
      instagram_url: m.instagram_url || '',
      sort_order: m.sort_order,
    })
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    const payload = {
      name: form.name,
      role: form.role,
      photo_url: form.photo_url || null,
      linkedin_url: form.linkedin_url || null,
      instagram_url: form.instagram_url || null,
      sort_order: form.sort_order,
    }
    if (editing) {
      await supabase.from('team_members').update(payload).eq('id', editing.id)
    } else {
      await supabase.from('team_members').insert(payload)
    }
    setSaving(false)
    setShowForm(false)
    fetchMembers()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this team member?')) return
    await supabase.from('team_members').delete().eq('id', id)
    fetchMembers()
  }

  return (
    <>
      <div className="admin-header">
        <h1>Team Members</h1>
        <button className="admin-btn primary" onClick={openNew}>+ Add Member</button>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : members.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <p>No team members yet. Add your first member.</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Role</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id}>
                  <td>
                    {m.photo_url ? (
                      <img src={m.photo_url} alt={m.name} style={{ width: 40, height: 40, borderRadius: 4, objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: 40, height: 40, borderRadius: 4, background: 'var(--ink-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, color: 'var(--circuit)' }}>
                        {m.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                    )}
                  </td>
                  <td style={{ fontWeight: 600 }}>{m.name}</td>
                  <td>{m.role}</td>
                  <td>{m.sort_order}</td>
                  <td>
                    <div className="actions">
                      <button className="admin-btn small" onClick={() => openEdit(m)}>Edit</button>
                      <button className="admin-btn small danger" onClick={() => handleDelete(m.id)}>Delete</button>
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
            <h2>{editing ? 'Edit Member' : 'Add Member'}</h2>
            <div className="admin-form">
              <div className="admin-form-group">
                <label>Photo</label>
                <ImageUpload
                  bucket="team-photos"
                  currentUrl={form.photo_url}
                  onUpload={(url) => setForm({ ...form, photo_url: url })}
                />
              </div>
              <div className="admin-form-group">
                <label>Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </div>
              <div className="admin-form-group">
                <label>Role</label>
                <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. President" />
              </div>
              <div className="admin-form-group">
                <label>LinkedIn URL (optional)</label>
                <input value={form.linkedin_url} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} placeholder="https://linkedin.com/in/..." />
              </div>
              <div className="admin-form-group">
                <label>Instagram URL (optional)</label>
                <input value={form.instagram_url} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} placeholder="https://instagram.com/..." />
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
