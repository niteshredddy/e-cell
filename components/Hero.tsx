export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-label eyebrow">Entrepreneurship Cell</div>
      <h1 className="headline">
        Where ideas get <em>wired</em> into ventures.
      </h1>
      <p className="hero-sub">
        We&apos;re the student-run circuit connecting first-time founders to mentors, funding, and
        the people who&apos;ve built it before. No pitch too rough — we help you prototype, test, and launch.
      </p>
      <div className="hero-actions">
        <a href="#join" className="btn-primary">Start Building →</a>
        <a href="#events" className="btn-secondary">See Upcoming Events</a>
      </div>

      <svg className="trail" viewBox="0 0 400 500" fill="none">
        <path
          id="tpath"
          d="M40 20 L40 140 L200 140 L200 260 L360 260 L360 380 L200 380 L200 480"
          stroke="var(--line)"
          strokeWidth="2"
        />
        <circle r="5" fill="var(--spark)" className="pulse">
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            path="M40 20 L40 140 L200 140 L200 260 L360 260 L360 380 L200 380 L200 480"
          />
        </circle>
        <circle cx="40" cy="20" r="4" fill="var(--circuit)" />
        <circle cx="200" cy="140" r="4" fill="var(--circuit)" />
        <circle cx="360" cy="260" r="4" fill="var(--circuit)" />
        <circle cx="200" cy="480" r="4" fill="var(--spark)" />
        <text x="52" y="16" fill="var(--muted)" fontFamily="IBM Plex Mono" fontSize="11">IDEA</text>
        <text x="212" y="136" fill="var(--muted)" fontFamily="IBM Plex Mono" fontSize="11">MENTOR</text>
        <text x="280" y="256" fill="var(--muted)" fontFamily="IBM Plex Mono" fontSize="11">BUILD</text>
        <text x="132" y="500" fill="var(--spark)" fontFamily="IBM Plex Mono" fontSize="11">LAUNCH</text>
      </svg>
    </section>
  )
}
