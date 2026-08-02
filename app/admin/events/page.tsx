'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  rsvp_link: string | null
}

export default function AdminEvents() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Event | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', event_date: '', rsvp_link: '' })
  const [saving, setSaving] = useState(false)
  const supabase = createClient()

  const fetchEvents = useCallback(async () => {
    const { data } = await supabase.from('events').select('*').order('event_date')
    setEvents(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchEvents() }, [fetchEvents])

  function openNew() {
    setEditing(null)
    setForm({ title: '', description: '', event_date: '', rsvp_link: '' })
    setShowForm(true)
  }

  function openEdit(ev: Event) {
    setEditing(ev)
    setForm({
      title: ev.title,
      description: ev.description,
      event_date: ev.event_date ? ev.event_date.slice(0, 10) : '',
      rsvp_link: ev.rsvp_link || '',
    })
    setShowForm(true)
  }

  async function handleSave() {
    setSaving(true)
    const payload = {
      title: form.title,
      description: form.description,
      event_date: form.event_date,
      rsvp_link: form.rsvp_link || null,
    }
    if (editing) {
      await supabase.from('events').update(payload).eq('id', editing.id)
    } else {
      await supabase.from('events').insert(payload)
    }
    setSaving(false)
    setShowForm(false)
    fetchEvents()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this event?')) return
    await supabase.from('events').delete().eq('id', id)
    fetchEvents()
  }

  const now = new Date()

  return (
    <>
      <div className="admin-header">
        <h1>Events</h1>
        <button className="admin-btn primary" onClick={openNew}>+ Add Event</button>
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : events.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📅</div>
          <p>No events yet. Add your first event.</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Status</th>
                <th>RSVP Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((ev) => {
                const isUpcoming = new Date(ev.event_date) >= now
                return (
                  <tr key={ev.id}>
                    <td>{new Date(ev.event_date).toLocaleDateString()}</td>
                    <td style={{ fontWeight: 600 }}>{ev.title}</td>
                    <td>
                      <span className={`status-badge ${isUpcoming ? 'accepted' : 'pending'}`}>
                        {isUpcoming ? 'Upcoming' : 'Past'}
                      </span>
                    </td>
                    <td>
                      {ev.rsvp_link ? (
                        <a href={ev.rsvp_link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--circuit)' }}>
                          Link ↗
                        </a>
                      ) : '—'}
                    </td>
                    <td>
                      <div className="actions">
                        <button className="admin-btn small" onClick={() => openEdit(ev)}>Edit</button>
                        <button className="admin-btn small danger" onClick={() => handleDelete(ev.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="admin-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? 'Edit Event' : 'Add Event'}</h2>
            <div className="admin-form">
              <div className="admin-form-group">
                <label>Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Ideation Bootcamp"
                />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe this event..."
                />
              </div>
              <div className="admin-form-group">
                <label>Event Date</label>
                <input
                  type="date"
                  value={form.event_date}
                  onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                />
              </div>
              <div className="admin-form-group">
                <label>RSVP Link (optional)</label>
                <input
                  value={form.rsvp_link}
                  onChange={(e) => setForm({ ...form, rsvp_link: e.target.value })}
                  placeholder="https://..."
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
