'use client'

import { useState } from 'react'

import Image from 'next/image'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header>
        <div className="logos-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Image src="/college-logo.jpg" alt="Sree Dattha Logo" width={45} height={45} style={{ objectFit: 'contain', background: '#fff', borderRadius: '50%', padding: '2px' }} />
          <Image src="/ecell-logo.jpg" alt="E-Cell Logo" width={120} height={45} style={{ objectFit: 'contain', background: '#fff', borderRadius: '4px', padding: '2px' }} />
        </div>
        <nav>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#startups">Startups</a></li>
          </ul>
        </nav>
        <a href="#join" className="nav-cta nav-cta-link">Join E-Cell →</a>
        <button className="burger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          ☰
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          ✕
        </button>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#programs" onClick={() => setMenuOpen(false)}>Programs</a>
        <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
        <a href="#team" onClick={() => setMenuOpen(false)}>Team</a>
        <a href="#startups" onClick={() => setMenuOpen(false)}>Startups</a>
        <a href="#join" className="nav-cta" onClick={() => setMenuOpen(false)}>Join E-Cell →</a>
      </div>
    </>
  )
}
