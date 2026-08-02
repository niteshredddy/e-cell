import { createClient } from '@/lib/supabase/server'
import RevealOnScroll from './RevealOnScroll'
import { ProgramsSkeleton } from './Skeleton'
import { ProgramIcon } from './ProgramIcons'
import { Suspense } from 'react'

async function ProgramsData() {
  const supabase = await createClient()
  const { data: programs, error } = await supabase
    .from('programs')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error || !programs || programs.length === 0) {
    return (
      <div className="programs">
        <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
          <div className="empty-state-icon">🎯</div>
          <p>No programs listed yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="programs">
      {programs.map((p) => (
        <div key={p.id} className="prog-card">
          <ProgramIcon name={p.icon || 'default'} />
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  )
}

export default function Programs() {
  return (
    <section id="programs">
      <RevealOnScroll>
        <div className="section-head">
          <h2 className="title">What we run</h2>
          <p className="section-note">
            Four tracks that cover every stage between a napkin sketch and a registered company.
          </p>
        </div>
      </RevealOnScroll>
      <RevealOnScroll>
        <Suspense fallback={<ProgramsSkeleton />}>
          <ProgramsData />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
}
