import React, { useState, useEffect, useCallback } from 'react'
import './Footer.css'

function MonogramIcon() {
  return (
    <svg className="footer-monogram" width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="50" cy="50" r="45" stroke="var(--color-gold)" strokeWidth="1.5" opacity="0.3" />
      <circle cx="50" cy="50" r="38" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
      {/* Horology teeth details */}
      <path d="M 50 12 L 47 22 L 53 22 Z" fill="var(--color-gold)" opacity="0.7" />
      <path d="M 50 88 L 47 78 L 53 78 Z" fill="var(--color-gold)" opacity="0.7" />
      <path d="M 12 50 L 22 47 L 22 53 Z" fill="var(--color-gold)" opacity="0.7" />
      <path d="M 88 50 L 78 47 L 78 53 Z" fill="var(--color-gold)" opacity="0.7" />
      {/* Crossbars */}
      <line x1="50" y1="12" x2="50" y2="88" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.4" />
      <line x1="12" y1="50" x2="88" y2="50" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.4" />
      <circle cx="50" cy="50" r="8" fill="#000" stroke="var(--color-gold)" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="2.5" fill="#ff3366" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const [precisionTime, setPrecisionTime] = useState('')

  // ── UTC/GMT Clock logic for luxury timepiece branding
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = String(now.getUTCHours()).padStart(2, '0')
      const minutes = String(now.getUTCMinutes()).padStart(2, '0')
      const seconds = String(now.getUTCSeconds()).padStart(2, '0')
      setPrecisionTime(`${hours}:${minutes}:${seconds} GMT`)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // ── Footer Nav link smooth scroll handler
  const handleFooterLinkClick = useCallback((e, targetId) => {
    e.preventDefault()
    const target = document.querySelector(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Footer Top Grid */}
        <div className="footer-grid">
          
          {/* Column 1: Monogram & Identity */}
          <div className="footer-col brand-col">
            <div className="footer-brand-wrap">
              <MonogramIcon />
              <span className="footer-brand-name">Aether Chrono</span>
            </div>
            <p className="footer-brand-tagline">
              Precision engineering meets haute horlogerie. Whispered luxury, built for the digital frontier.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col links-col">
            <h4 className="footer-col-title">Atelier</h4>
            <ul className="footer-nav" role="list">
              {[
                { label: 'Collections', href: '#collections' },
                { label: 'Technology',  href: '#technology'  },
                { label: 'Craftsmanship', href: '#craftsmanship' },
                { label: 'Contact Us',    href: '#contact'     },
              ].map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="footer-nav-link"
                    onClick={(e) => handleFooterLinkClick(e, href)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Live Status & Horology Clock */}
          <div className="footer-col clock-col">
            <h4 className="footer-col-title">Status</h4>
            
            <div className="status-indicator-row">
              <span className="status-pulse-dot" />
              <span className="status-label">Atelier Online // Response active</span>
            </div>

            <div className="precision-clock-wrap">
              <span className="clock-label">Precision Time</span>
              <span className="clock-value">{precisionTime}</span>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <span className="footer-copy">
            &copy; {year} Aether Chrono. All rights reserved. Crafted for seekers of precision.
          </span>
          <div className="footer-legal-links">
            <a href="#privacy" className="legal-link" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#terms" className="legal-link" onClick={(e) => e.preventDefault()}>Bespoke Terms</a>
            <a href="#sustainability" className="legal-link" onClick={(e) => e.preventDefault()}>Carbon Neutrality</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

