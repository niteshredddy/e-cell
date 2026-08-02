import { createClient } from '@/lib/supabase/server'
import RevealOnScroll from './RevealOnScroll'
import { StartupsSkeleton } from './Skeleton'
import { Suspense } from 'react'

async function StartupsData() {
  const supabase = await createClient()
  const { data: startups, error } = await supabase
    .from('startups')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error || !startups || startups.length === 0) {
    return (
      <div className="spot-grid">
        <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
          <div className="empty-state-icon">🚀</div>
          <p>No startup spotlights yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="spot-grid">
      {startups.map((s) => (
        <div key={s.id} className="spot-card">
          {s.logo_url && (
            <img src={s.logo_url} alt={`${s.name} logo`} className="spot-logo" loading="lazy" />
          )}
          <div className="spot-tag">{s.sector}</div>
          <h3>{s.name}</h3>
          {s.tagline && <div className="spot-tagline">{s.tagline}</div>}
          <p>{s.description}</p>
        </div>
      ))}
    </div>
  )
}

export default function Startups() {
  return (
    <section id="startups">
      <RevealOnScroll>
        <div className="section-head">
          <h2 className="title">Built here, launched out</h2>
          <p className="section-note">A few ventures that started as E-Cell projects.</p>
        </div>
      </RevealOnScroll>
      <RevealOnScroll>
        <Suspense fallback={<StartupsSkeleton />}>
          <StartupsData />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
}
