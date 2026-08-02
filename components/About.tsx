import { createClient } from '@/lib/supabase/server'
import RevealOnScroll from './RevealOnScroll'
import { StatsSkeleton } from './Skeleton'
import { Suspense } from 'react'

async function StatsData() {
  const supabase = await createClient()
  const { data: stats, error } = await supabase
    .from('stats')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error || !stats || stats.length === 0) {
    return (
      <div className="stats">
        <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
          <div className="empty-state-icon">📊</div>
          <p>No stats available yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="stats">
      {stats.map((s) => (
        <div key={s.id} className="stat">
          <div className="num">{s.value}</div>
          <div className="lbl">{s.label}</div>
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <section id="about">
      <RevealOnScroll className="about-grid">
        <div className="about-copy">
          <div className="eyebrow" style={{ marginBottom: 22 }}>About Us</div>
          <h2 className="title" style={{ marginBottom: 26 }}>
            We turn campus curiosity into companies.
          </h2>
          <p>
            E-Cell is a student-run body dedicated to building an entrepreneurial culture on campus. We run
            the programs, workshops and networks that take a person from &ldquo;I have an idea&rdquo; to &ldquo;I have a
            company.&rdquo;
          </p>
          <p>
            Every year we work with hundreds of students across departments — engineers, designers, business
            majors — who come together to prototype real ventures, not just business plan slides.
          </p>
        </div>
        <Suspense fallback={<StatsSkeleton />}>
          <StatsData />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
}
