'use client'

import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import Image from 'next/image'
import { ReactNode } from 'react'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/stats', label: 'Stats', icon: '🔢' },
  { href: '/admin/programs', label: 'Programs', icon: '🎯' },
  { href: '/admin/events', label: 'Events', icon: '📅' },
  { href: '/admin/team', label: 'Team', icon: '👥' },
  { href: '/admin/startups', label: 'Startups', icon: '🚀' },
  { href: '/admin/applications', label: 'Applications', icon: '📨' },
]

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  // Don't apply admin layout to login page
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <Link href="/" className="logos-container" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Image src="/college-logo.jpg" alt="Sree Dattha Logo" width={30} height={30} style={{ objectFit: 'contain', background: '#fff', borderRadius: '50%', padding: '2px' }} />
            <Image src="/ecell-logo.jpg" alt="E-Cell Logo" width={80} height={30} style={{ objectFit: 'contain', background: '#fff', borderRadius: '4px', padding: '2px' }} />
          </Link>
          <div style={{ color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono), monospace', marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Admin Panel
          </div>
        </div>
        <nav>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? 'active' : ''}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div style={{ padding: '20px 24px', marginTop: 'auto', borderTop: '1px solid var(--line)' }}>
          <button onClick={handleLogout} className="admin-btn" style={{ width: '100%' }}>
            Sign Out
          </button>
        </div>
      </aside>
      <main className="admin-main">
        {children}
      </main>
    </div>
  )
}
