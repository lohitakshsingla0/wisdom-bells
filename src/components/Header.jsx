import { useEffect, useState } from 'react'
import { WA_FREE_CLASS } from '../lib.js'
import { WhatsAppIcon } from './Icons.jsx'

const LINKS = [
  ['#programs', 'Programs'],
  ['#mentor', 'Mentor'],
  ['#why', 'Why Us'],
  ['#future', 'Workshops'],
  ['#books', 'Books'],
  ['#visit', 'Visit'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header id="top" className={scrolled ? 'scrolled' : ''}>
        <div className="nav">
          <a className="brand" href="#top" aria-label="Wisdom Bells home">
            <span className="brand-emblem imgbox" role="img" aria-label="Wisdom Bells emblem" />
            <span className="bt">
              <b>Wisdom Bells</b>
              <span>A wise investment for future</span>
            </span>
          </a>
          <nav className="navlinks" aria-label="Primary">
            {LINKS.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <div className="nav-cta">
            <a className="btn btn-gold" href={WA_FREE_CLASS} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Book a Free Class
            </a>
            <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="top">
          <span className="imgbox" role="img" aria-label="Wisdom Bells emblem" />
          <button className="x-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn btn-gold" href={WA_FREE_CLASS} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Book a Free Class on WhatsApp
        </a>
      </div>
    </>
  )
}
