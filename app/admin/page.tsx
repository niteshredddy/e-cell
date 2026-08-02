import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [statsRes, programsRes, eventsRes, teamRes, startupsRes, appsRes] = await Promise.all([
    supabase.from('stats').select('id', { count: 'exact', head: true }),
    supabase.from('programs').select('id', { count: 'exact', head: true }),
    supabase.from('events').select('id', { count: 'exact', head: true }),
    supabase.from('team_members').select('id', { count: 'exact', head: true }),
    supabase.from('startups').select('id', { count: 'exact', head: true }),
    supabase.from('applications').select('id', { count: 'exact', head: true }),
  ])

  const counts = [
    { label: 'Stats', value: statsRes.count ?? 0 },
    { label: 'Programs', value: programsRes.count ?? 0 },
    { label: 'Events', value: eventsRes.count ?? 0 },
    { label: 'Team Members', value: teamRes.count ?? 0 },
    { label: 'Startups', value: startupsRes.count ?? 0 },
    { label: 'Applications', value: appsRes.count ?? 0 },
  ]

  // Get recent applications
  const { data: recentApps } = await supabase
    .from('applications')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <>
      <div className="admin-header">
        <h1>Dashboard</h1>
      </div>

      <div className="admin-stats-grid">
        {counts.map((c) => (
          <div key={c.label} className="admin-stat-card">
            <div className="label">{c.label}</div>
            <div className="value">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h3>Recent Applications</h3>
        {recentApps && recentApps.length > 0 ? (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentApps.map((app) => (
                <tr key={app.id}>
                  <td>{app.full_name}</td>
                  <td>{app.email}</td>
                  <td>{app.department}</td>
                  <td>
                    <span className={`status-badge ${app.status || 'pending'}`}>
                      {app.status || 'pending'}
                    </span>
                  </td>
                  <td>{new Date(app.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <p>No applications yet</p>
          </div>
        )}
      </div>
    </>
  )
}
