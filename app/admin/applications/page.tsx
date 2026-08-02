'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Application {
  id: string
  full_name: string
  email: string
  department: string
  year: string
  message: string | null
  status: string | null
  created_at: string
}

const STATUSES = ['all', 'pending', 'reviewed', 'accepted', 'rejected'] as const

export default function AdminApplications() {
  const [apps, setApps] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')
  const [selectedApp, setSelectedApp] = useState<Application | null>(null)
  const supabase = createClient()

  const fetchApps = useCallback(async () => {
    const { data } = await supabase
      .from('applications')
      .select('*')
      .order('created_at', { ascending: false })
    setApps(data || [])
    setLoading(false)
  }, [supabase])

  useEffect(() => { fetchApps() }, [fetchApps])

  async function updateStatus(id: string, status: string) {
    await supabase.from('applications').update({ status }).eq('id', id)
    fetchApps()
    if (selectedApp?.id === id) {
      setSelectedApp({ ...selectedApp, status })
    }
  }

  const filtered = filter === 'all'
    ? apps
    : apps.filter((a) => (a.status || 'pending') === filter)

  return (
    <>
      <div className="admin-header">
        <h1>Applications</h1>
        <div style={{ color: 'var(--muted)', fontSize: 14 }}>
          {apps.length} total
        </div>
      </div>

      <div className="filter-bar">
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`filter-btn ${filter === s ? 'active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s} ({s === 'all' ? apps.length : apps.filter((a) => (a.status || 'pending') === s).length})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="empty-state"><p>Loading...</p></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📨</div>
          <p>No applications {filter !== 'all' ? `with status "${filter}"` : 'yet'}</p>
        </div>
      ) : (
        <div className="admin-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id}>
                  <td style={{ fontWeight: 600 }}>{app.full_name}</td>
                  <td>{app.email}</td>
                  <td>{app.department}</td>
                  <td>{app.year}</td>
                  <td>
                    <span className={`status-badge ${app.status || 'pending'}`}>
                      {app.status || 'pending'}
                    </span>
                  </td>
                  <td>{new Date(app.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="actions">
                      <button className="admin-btn small" onClick={() => setSelectedApp(app)}>View</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedApp && (
        <div className="admin-modal-overlay" onClick={() => setSelectedApp(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Application Details</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Name</div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{selectedApp.full_name}</div>
              </div>
              <div>
                <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Email</div>
                <div>{selectedApp.email}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Department</div>
                  <div>{selectedApp.department}</div>
                </div>
                <div>
                  <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Year</div>
                  <div>{selectedApp.year}</div>
                </div>
              </div>
              {selectedApp.message && (
                <div>
                  <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Message</div>
                  <div style={{ lineHeight: 1.6, color: 'var(--muted)' }}>{selectedApp.message}</div>
                </div>
              )}
              <div>
                <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Applied</div>
                <div>{new Date(selectedApp.created_at).toLocaleString()}</div>
              </div>
              <div>
                <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Status</div>
                <span className={`status-badge ${selectedApp.status || 'pending'}`} style={{ marginBottom: 12, display: 'inline-block' }}>
                  {selectedApp.status || 'pending'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="admin-btn small" onClick={() => updateStatus(selectedApp.id, 'reviewed')} style={{ borderColor: 'var(--circuit)', color: 'var(--circuit)' }}>
                  Mark Reviewed
                </button>
                <button className="admin-btn small" onClick={() => updateStatus(selectedApp.id, 'accepted')} style={{ borderColor: '#48bb78', color: '#48bb78' }}>
                  Accept
                </button>
                <button className="admin-btn small danger" onClick={() => updateStatus(selectedApp.id, 'rejected')}>
                  Reject
                </button>
              </div>
              <div style={{ marginTop: 8 }}>
                <button className="admin-btn" onClick={() => setSelectedApp(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
