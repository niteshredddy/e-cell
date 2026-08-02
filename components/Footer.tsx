import Image from 'next/image'

export default function Footer() {
  return (
    <footer>
      <div className="logos-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Image src="/college-logo.jpg" alt="Sree Dattha Logo" width={40} height={40} style={{ objectFit: 'contain', background: '#fff', borderRadius: '50%', padding: '2px' }} />
        <Image src="/ecell-logo.jpg" alt="E-Cell Logo" width={100} height={40} style={{ objectFit: 'contain', background: '#fff', borderRadius: '4px', padding: '2px' }} />
      </div>
      <ul className="foot-links">
        <li><a href="#">Instagram</a></li>
        <li><a href="#">LinkedIn</a></li>
        <li><a href="#">Email</a></li>
      </ul>
      <div className="foot-meta">© 2026 Entrepreneurship Cell · Made by students, for students</div>
    </footer>
  )
}
