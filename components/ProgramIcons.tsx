import { ReactNode } from 'react'

// Fixed set of named icons for the programs section.
// The DB `icon` field stores one of these keys (e.g. "workshop", "mentorship").
// Any unrecognized key falls back to "default".

const icons: Record<string, ReactNode> = {
  workshop: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <path
        d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  mentorship: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <path
        d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  funding: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <path
        d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  resources: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  incubator: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <path
        d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  hackathon: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <polyline points="16 18 22 12 16 6" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="8 6 2 12 8 18" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="14" y1="4" x2="10" y2="20" strokeLinecap="round" />
    </svg>
  ),
  networking: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <circle cx="12" cy="5" r="3" />
      <circle cx="5" cy="19" r="3" />
      <circle cx="19" cy="19" r="3" />
      <line x1="12" y1="8" x2="5" y2="16" strokeLinecap="round" />
      <line x1="12" y1="8" x2="19" y2="16" strokeLinecap="round" />
    </svg>
  ),
  default: (
    <svg className="prog-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

// All valid icon names for use in admin dropdowns
export const ICON_NAMES = Object.keys(icons).filter((k) => k !== 'default')

export function ProgramIcon({ name }: { name: string }) {
  return <>{icons[name] || icons.default}</>
}
