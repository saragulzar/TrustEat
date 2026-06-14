'use client'

import { useEffect, useRef } from 'react'

export default function Navbar() {
  const linksRef = useRef<HTMLAnchorElement[]>([])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            linksRef.current.forEach((a) => {
              if (a) {
                a.style.color =
                  a.getAttribute('href') === '#' + e.target.id
                    ? 'var(--gold)'
                    : 'rgba(255,255,255,0.8)'
              }
            })
          }
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const setRef = (el: HTMLAnchorElement | null, i: number) => {
    if (el) linksRef.current[i] = el
  }

  return (
    <nav>
      <div className="nav-logo">TrustEat</div>
      <ul className="nav-links">
        {[
          { href: '#discovery', label: 'Discover' },
          { href: '#gps-section', label: 'GPS Verify' },
          { href: '#ai-section', label: 'AI Scan' },
          { href: '#trust-section', label: 'TrustScore' },
          { href: '#auth-section', label: 'Sign In' },
        ].map((link, i) => (
          <li key={link.href}>
            <a href={link.href} ref={(el) => setRef(el, i)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-icons">
        <svg viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <svg viewBox="0 0 24 24">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>
    </nav>
  )
}
