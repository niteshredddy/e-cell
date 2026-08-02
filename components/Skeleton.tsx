export function SkeletonText({ width = '80%', className = '' }: { width?: string; className?: string }) {
  return <div className={`skeleton skeleton-text ${className}`} style={{ width }} />
}

export function SkeletonHeading({ width = '60%' }: { width?: string }) {
  return <div className="skeleton skeleton-heading" style={{ width }} />
}

export function SkeletonBlock({ height = '200px', width = '100%' }: { height?: string; width?: string }) {
  return <div className="skeleton" style={{ height, width }} />
}

export function StatsSkeleton() {
  return (
    <div className="stats">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="stat skeleton-stat">
          <div className="skeleton skeleton-heading" style={{ width: '70%' }} />
          <div className="skeleton skeleton-text" style={{ width: '80%' }} />
        </div>
      ))}
    </div>
  )
}

export function ProgramsSkeleton() {
  return (
    <div className="programs">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton" style={{ width: 34, height: 34, marginBottom: 22 }} />
          <div className="skeleton skeleton-heading" style={{ width: '60%', height: 20 }} />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text short" />
        </div>
      ))}
    </div>
  )
}

export function TimelineSkeleton() {
  return (
    <div className="timeline">
      {[1, 2, 3].map((i) => (
        <div key={i} className="tl-item">
          <div className="skeleton skeleton-text" style={{ width: '80px' }} />
          <div className="skeleton skeleton-heading" style={{ width: '50%', height: 24 }} />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text short" />
        </div>
      ))}
    </div>
  )
}

export function TeamSkeleton() {
  return (
    <div className="team-grid">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="member">
          <div className="skeleton skeleton-avatar" />
          <div className="skeleton skeleton-heading" style={{ width: '70%', height: 16, marginTop: 16 }} />
          <div className="skeleton skeleton-text short" style={{ marginTop: 8 }} />
        </div>
      ))}
    </div>
  )
}

export function StartupsSkeleton() {
  return (
    <div className="spot-grid">
      {[1, 2, 3].map((i) => (
        <div key={i} className="spot-card">
          <div className="skeleton skeleton-text" style={{ width: '60px' }} />
          <div className="skeleton skeleton-heading" style={{ width: '50%', height: 22, marginTop: 14 }} />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text short" />
        </div>
      ))}
    </div>
  )
}
