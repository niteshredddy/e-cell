import { createClient } from '@/lib/supabase/server'
import RevealOnScroll from './RevealOnScroll'
import { TeamSkeleton } from './Skeleton'
import { Suspense } from 'react'

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

async function TeamData() {
  const supabase = await createClient()
  const { data: members, error } = await supabase
    .from('team_members')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error || !members || members.length === 0) {
    return (
      <div className="team-grid">
        <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
          <div className="empty-state-icon">👥</div>
          <p>Team members coming soon</p>
        </div>
      </div>
    )
  }

  return (
    <div className="team-grid">
      {members.map((m) => (
        <div key={m.id} className="member">
          <div className="avatar">
            {m.photo_url ? (
              <img src={m.photo_url} alt={m.name} loading="lazy" />
            ) : (
              getInitials(m.name)
            )}
          </div>
          <h4>{m.name}</h4>
          <span>{m.role}</span>
          {(m.linkedin_url || m.instagram_url) && (
            <div className="member-socials">
              {m.linkedin_url && (
                <a href={m.linkedin_url} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              {m.instagram_url && (
                <a href={m.instagram_url} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function Team() {
  return (
    <section id="team">
      <RevealOnScroll>
        <div className="section-head">
          <h2 className="title">The core team</h2>
          <p className="section-note">Students who run the day-to-day — from events to partnerships to design.</p>
        </div>
      </RevealOnScroll>
      <RevealOnScroll>
        <Suspense fallback={<TeamSkeleton />}>
          <TeamData />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
}
