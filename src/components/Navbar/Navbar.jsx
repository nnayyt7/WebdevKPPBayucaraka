import { useEffect, useState } from 'react'
import Logo from '../Logo/Logo.jsx'
import './Navbar.css'

const links = ['Home', 'Equipment', 'Hiking Guide', 'About us', 'Blog']

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function AccountIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="10" r="3.2" />
      <path d="M5.5 18.7c1.6-2.2 3.9-3.4 6.5-3.4s4.9 1.2 6.5 3.4" />
    </svg>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)

  // Tutup menu HP dengan tombol Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const pick = (e, link) => {
    e.preventDefault()
    setActive(link)
    setOpen(false)
  }

  return (
    <>
    <header className={`navbar ${open ? 'is-open' : ''}`}>
      <Logo />

      <nav className="navbar__links">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className={`navbar__link ${active === link ? 'is-active' : ''}`}
            onClick={(e) => pick(e, link)}
          >
            {link}
          </a>
        ))}
      </nav>

      <div className="navbar__actions">
        <a href="#" className="navbar__account">
          <AccountIcon />
          <span>Account</span>
        </a>
        <a href="#" className="navbar__cta">
          <span>Get Started</span>
          <ArrowIcon />
        </a>
      </div>

      <button
        className="navbar__burger"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>

    {/* Menu layar penuh untuk HP & tablet */}
    <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="mobile-menu__links">
          {links.map((link, i) => (
            <a
              key={link}
              href="#"
              style={{ '--i': i }}
              className={active === link ? 'is-active' : ''}
              onClick={(e) => pick(e, link)}
              tabIndex={open ? 0 : -1}
            >
              {link}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__actions" style={{ '--i': links.length }}>
          <a href="#" className="navbar__account" tabIndex={open ? 0 : -1}>
            <AccountIcon />
            <span>Account</span>
          </a>
          <a href="#" className="navbar__cta" tabIndex={open ? 0 : -1}>
            <span>Get Started</span>
            <ArrowIcon />
          </a>
        </div>
    </div>
    </>
  )
}
