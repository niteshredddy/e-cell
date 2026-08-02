import { createClient } from '@/lib/supabase/server'
import RevealOnScroll from './RevealOnScroll'
import { TimelineSkeleton } from './Skeleton'
import { Suspense } from 'react'

async function EventsData() {
  const supabase = await createClient()
  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true })

  if (error || !events || events.length === 0) {
    return (
      <div className="timeline">
        <div className="empty-state">
          <div className="empty-state-icon">📅</div>
          <p>No events yet — check back soon</p>
        </div>
      </div>
    )
  }

  const now = new Date()

  return (
    <div className="timeline">
      {events.map((ev) => {
        const eventDate = new Date(ev.event_date)
        const isUpcoming = eventDate >= now
        const monthLabel = eventDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

        return (
          <div key={ev.id} className={`tl-item ${isUpcoming ? 'upcoming' : 'past'}`}>
            <div className="tl-month">{monthLabel}</div>
            <h3>{ev.title}</h3>
            <p>{ev.description}</p>
            {isUpcoming && ev.rsvp_link && (
              <a href={ev.rsvp_link} target="_blank" rel="noopener noreferrer" className="tl-rsvp">
                RSVP →
              </a>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function Events() {
  return (
    <section id="events">
      <RevealOnScroll>
        <div className="section-head">
          <h2 className="title">This year&apos;s circuit</h2>
          <p className="section-note">Our flagship events, in order — each one a step toward launch.</p>
        </div>
      </RevealOnScroll>
      <RevealOnScroll>
        <Suspense fallback={<TimelineSkeleton />}>
          <EventsData />
        </Suspense>
      </RevealOnScroll>
    </section>
  )
}
