import React, { useRef, useCallback, useState } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import './ContactSection.css'

// ── Icon components (inline SVGs — no extra dep needed) ──────────────────────

function BalanceWheelIcon() {
  return (
    <svg className="balance-wheel-svg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Spiral hairspring */}
      <path d="M100,100 C105,100 105,92 100,92 C90,92 90,108 100,108 C115,108 115,84 100,84 C78,84 78,116 100,116 C125,116 125,76 100,76 C68,76 68,124 100,124 C135,124 135,68 100,68" stroke="rgba(201, 168, 124, 0.12)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Outer Rim */}
      <circle cx="100" cy="100" r="80" stroke="rgba(201, 168, 124, 0.15)" strokeWidth="3.5" />
      {/* Inner Rim */}
      <circle cx="100" cy="100" r="73" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
      {/* 3 Spokes */}
      <line x1="100" y1="20" x2="100" y2="100" stroke="rgba(201, 168, 124, 0.15)" strokeWidth="2.5" />
      <line x1="100" y1="100" x2="31" y2="140" stroke="rgba(201, 168, 124, 0.15)" strokeWidth="2.5" />
      <line x1="100" y1="100" x2="169" y2="140" stroke="rgba(201, 168, 124, 0.15)" strokeWidth="2.5" />
      {/* Screws on Rim */}
      <circle cx="100" cy="20" r="2.2" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="100" cy="180" r="2.2" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="20" cy="100" r="2.2" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="180" cy="100" r="2.2" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="43.4" cy="50" r="2.0" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="156.6" cy="50" r="2.0" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="43.4" cy="150" r="2.0" fill="var(--color-gold)" opacity="0.6" />
      <circle cx="156.6" cy="150" r="2.0" fill="var(--color-gold)" opacity="0.6" />
      {/* Center Jewel */}
      <circle cx="100" cy="100" r="10" fill="#111" stroke="rgba(201, 168, 124, 0.25)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="4.5" fill="#ff3366" opacity="0.8" />
      <circle cx="98.5" cy="98.5" r="1.5" fill="rgba(255,255,255,0.7)" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  )
}

// ── Component ────────────────────────────────────────────────────────────────

export default function ContactSection() {
  // Entrance animation via IntersectionObserver
  const { ref: contentRef, isIntersecting } = useIntersectionObserver({ threshold: 0.2 })

  // State to manage transient clipboard success toast
  const [toastMessage, setToastMessage] = useState('')
  const [showToast, setShowToast] = useState(false)

  // Copy-to-clipboard for email
  const copyEmail = useCallback(async (e) => {
    e.preventDefault() // prevent mailto from opening

    try {
      await navigator.clipboard.writeText('dshiners33@gmail.com')
      setToastMessage('Email copied to clipboard')
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2500)
    } catch {
      // Fallback: just open mailto if clipboard is blocked
      window.location.href = 'mailto:dshiners33@gmail.com'
    }
  }, [])

  return (
    <section id="contact" className="contact-section">
      {/* Background Rotating Balance Wheel */}
      <div className="contact-bg-gear">
        <BalanceWheelIcon />
      </div>

      <div
        ref={contentRef}
        className={`contact-content${isIntersecting ? ' contact-visible' : ''}`}
      >
        <div className="contact-grid">
          
          {/* Left Column: Editorial & Philosophy */}
          <div className="contact-left">
            <div className="atelier-coordinates">
              <span className="coord-dot" />
              <span className="coord-text">Atelier Le Locle &bull; 47&deg;06'N, 6&deg;49'E</span>
            </div>
            
            <p className="contact-eyebrow">Contact Us</p>
            <h2 className="contact-headline">We'd love to talk time with you.</h2>
            
            <div className="contact-brand-statement">
              <p className="statement-large">PRECISION IN DETAIL. ELEGANCE IN PERPETUITY.</p>
              <p className="statement-sub">Every Aether Chrono commission is documented, finished, and tracked by our master horologists. Our atelier remains at your service.</p>
            </div>
          </div>

          {/* Right Column: Portal Cards & Actions */}
          <div className="contact-right">
            <p className="contact-subtext">
              Reach out for bespoke inquiries, press, or a private consultation. Every timepiece deserves a personal story.
            </p>

            <div className="contact-portals">
              {/* WhatsApp Portal */}
              <a
                href="https://wa.me/919843374813"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-portal-card"
                aria-label="Consult via WhatsApp"
              >
                <div className="portal-header">
                  <div className="portal-status">
                    <span className="pulse-dot green" />
                    <span className="status-text">Concierge Active</span>
                  </div>
                  <span className="portal-action-icon">
                    <ExternalIcon />
                  </span>
                </div>
                <div className="portal-body">
                  <div className="portal-icon-wrap">
                    <WhatsAppIcon />
                  </div>
                  <div className="portal-info">
                    <span className="portal-label">Instant Chat</span>
                    <span className="portal-value">+91 98433 74813</span>
                  </div>
                </div>
                <div className="portal-footer">
                  <span>Typical response time &lt; 5m</span>
                </div>
              </a>

              {/* Email Portal */}
              <a
                href="mailto:dshiners33@gmail.com"
                className="contact-portal-card"
                aria-label="Inquire via Email"
                onClick={copyEmail}
              >
                <div className="portal-header">
                  <div className="portal-status">
                    <span className="pulse-dot amber" />
                    <span className="status-text">Inquiries Open</span>
                  </div>
                  <span className="portal-action-icon copy-text">
                    Copy
                  </span>
                </div>
                <div className="portal-body">
                  <div className="portal-icon-wrap">
                    <EmailIcon />
                  </div>
                  <div className="portal-info">
                    <span className="portal-label">Direct Mail</span>
                    <span className="portal-value">dshiners33@gmail.com</span>
                  </div>
                </div>
                <div className="portal-footer">
                  <span>Typical response time &lt; 12h</span>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Toast Notification */}
      <div className={`contact-toast${showToast ? ' toast-visible' : ''}`} role="alert" aria-live="polite">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="toast-icon">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <span className="toast-message">{toastMessage}</span>
      </div>
    </section>
  )
}
