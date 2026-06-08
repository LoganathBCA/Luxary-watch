import React, { useRef, useEffect, useCallback, memo } from 'react'
import './CollectionsSection.css'


function CollectionsSection() {
  // ── Video ref — lazy src injection + play/pause via IntersectionObserver
  const videoRef     = useRef(null)
  const sectionRef   = useRef(null)
  const videoLoadedRef = useRef(false)  // guard: only set src once

  // ── Individual card refs for staggered entrance
  const cardRefs        = useRef([])
  const cardObserverRef = useRef(null)

  // ── IntersectionObserver: lazy-load video src + play/pause
  useEffect(() => {
    const section = sectionRef.current
    const video   = videoRef.current
    if (!section || !video) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting) {
          // Lazy-inject src the first time section enters viewport
          if (!videoLoadedRef.current) {
            video.src = '/videos/background-video.mp4'
            video.load()
            videoLoadedRef.current = true
          }
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // ── Staggered card entrance: observe each card, add .card-visible on entry
  const setCardRef = useCallback((el, index) => {
    cardRefs.current[index] = el
  }, [])

  useEffect(() => {
    // Clean up any previous observer
    if (cardObserverRef.current) cardObserverRef.current.disconnect()

    cardObserverRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add visible class — CSS handles the animation via animationDelay
            entry.target.classList.add('card-visible')
            // Stop observing once animated in
            cardObserverRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    // Observe every card
    cardRefs.current.forEach((card) => {
      if (card) cardObserverRef.current.observe(card)
    })

    return () => cardObserverRef.current?.disconnect()
  }, [])

  return (
    <section
      id="collections"
      className="collections-section"
      ref={sectionRef}
    >
      {/* Background Video — src injected lazily by IntersectionObserver; preload=none keeps network idle */}
      <video
        ref={videoRef}
        className="collections-video"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
      />

      {/* Dark luxury overlay for readability and contrast */}
      <div className="collections-overlay" />

      {/* Section Content */}
      <div className="collections-content">
        <header className="collections-header">
          <h2 className="collections-title">Our Collection</h2>
          <p className="collections-subtitle">Three expressions of precision.</p>
        </header>

        {/* Cards Grid */}
        <div className="collections-grid">

          {/* Card 1 — Aether Chrono One */}
          <div
            className="collection-card"
            ref={(el) => setCardRef(el, 0)}
            style={{ '--card-delay': '0ms' }}
          >
            <span className="card-badge">Flagship</span>
            <div className="card-visual-wrapper">
              <svg className="watch-vector" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Watch Straps */}
                <path d="M75 15 L125 15 L120 45 L80 45 Z" fill="url(#strapGrad-titanium)" opacity="0.9" />
                <path d="M75 185 L125 185 L120 155 L80 155 Z" fill="url(#strapGrad-titanium)" opacity="0.9" />

                {/* Outer Ring Glow */}
                <circle cx="100" cy="100" r="58" fill="url(#goldGlow)" opacity="0.25" />

                {/* Metal Case & Bezel */}
                <circle cx="100" cy="100" r="54" fill="#151719" stroke="#8A8D91" strokeWidth="4.5" />
                <circle cx="100" cy="100" r="49" stroke="#C9A87C" strokeWidth="1" opacity="0.6" />

                {/* Dial Face */}
                <circle cx="100" cy="100" r="48" fill="url(#dialFaceGrad)" />

                {/* Watch Dial Markings */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="100"
                    y1="56"
                    x2="100"
                    y2="60"
                    stroke={deg % 90 === 0 ? "#C9A87C" : "rgba(255, 255, 255, 0.4)"}
                    strokeWidth={deg % 90 === 0 ? "1.5" : "1"}
                    transform={`rotate(${deg} 100 100)`}
                  />
                ))}

                {/* Sapphire Lens Reflection */}
                <path d="M60 70 Q100 50 140 70 Q100 45 60 70 Z" fill="rgba(255, 255, 255, 0.08)" />

                {/* Watch Hands */}
                <line x1="100" y1="100" x2="100" y2="68" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="100" y1="100" x2="128" y2="108" stroke="#C9A87C" strokeWidth="2" strokeLinecap="round" />
                <line x1="100" y1="100" x2="80" y2="130" stroke="#ff4d4d" strokeWidth="1" strokeLinecap="round" />

                {/* Center Pin */}
                <circle cx="100" cy="100" r="3.5" fill="#C9A87C" />
                <circle cx="100" cy="100" r="1.5" fill="#151719" />

                {/* SVG Definitions */}
                <defs>
                  <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#C9A87C" />
                    <stop offset="100%" stopColor="#C9A87C" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="strapGrad-titanium" x1="75" y1="15" x2="125" y2="15" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2A2C2E" />
                    <stop offset="50%" stopColor="#8A8D91" />
                    <stop offset="100%" stopColor="#2A2C2E" />
                  </linearGradient>
                  <linearGradient id="dialFaceGrad" x1="100" y1="52" x2="100" y2="148" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#08090A" />
                    <stop offset="100%" stopColor="#1E2022" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h3 className="card-title">Aether Chrono One</h3>
            <p className="card-subtitle">The Flagship — Titanium / Gold</p>
            <p className="card-description">
              Pure brushed titanium chassis housing our signature gold-trimmed layout. A balanced union of strength and heritage.
            </p>
            <button className="card-cta">Configure</button>
          </div>

          {/* Card 2 — Aether Chrono Dune */}
          <div
            className="collection-card"
            ref={(el) => setCardRef(el, 1)}
            style={{ '--card-delay': '150ms' }}
          >
            <span className="card-badge">Edition</span>
            <div className="card-visual-wrapper">
              <svg className="watch-vector" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Watch Straps (Cream/Sand theme) */}
                <path d="M75 15 L125 15 L120 45 L80 45 Z" fill="url(#strapGrad-dune)" opacity="0.9" />
                <path d="M75 185 L125 185 L120 155 L80 155 Z" fill="url(#strapGrad-dune)" opacity="0.9" />

                {/* Bezel Glow */}
                <circle cx="100" cy="100" r="58" fill="url(#duneGlow)" opacity="0.2" />

                {/* Sandblasted Case & Bezel */}
                <circle cx="100" cy="100" r="54" fill="#1B1C1D" stroke="#A39D95" strokeWidth="4.5" />
                <circle cx="100" cy="100" r="49" stroke="#E3DAC9" strokeWidth="0.8" opacity="0.5" />

                {/* Dial Face */}
                <circle cx="100" cy="100" r="48" fill="url(#duneDialGrad)" />

                {/* Watch Dial Markings */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="100"
                    y1="56"
                    x2="100"
                    y2="60"
                    stroke={deg % 90 === 0 ? "#E3DAC9" : "rgba(227, 218, 201, 0.35)"}
                    strokeWidth={deg % 90 === 0 ? "1.5" : "0.8"}
                    transform={`rotate(${deg} 100 100)`}
                  />
                ))}

                {/* Sapphire Lens Reflection */}
                <path d="M60 70 Q100 50 140 70 Q100 45 60 70 Z" fill="rgba(255, 255, 255, 0.08)" />

                {/* Watch Hands */}
                <line x1="100" y1="100" x2="108" y2="65" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="100" y1="100" x2="132" y2="92" stroke="#E3DAC9" strokeWidth="2" strokeLinecap="round" />
                <line x1="100" y1="100" x2="72" y2="120" stroke="#A39D95" strokeWidth="1" strokeLinecap="round" />

                {/* Center Pin */}
                <circle cx="100" cy="100" r="3.5" fill="#E3DAC9" />
                <circle cx="100" cy="100" r="1.5" fill="#1B1C1D" />

                {/* SVG Definitions */}
                <defs>
                  <radialGradient id="duneGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E3DAC9" />
                    <stop offset="100%" stopColor="#E3DAC9" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="strapGrad-dune" x1="75" y1="15" x2="125" y2="15" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#B5A99B" />
                    <stop offset="50%" stopColor="#E3DAC9" />
                    <stop offset="100%" stopColor="#B5A99B" />
                  </linearGradient>
                  <linearGradient id="duneDialGrad" x1="100" y1="52" x2="100" y2="148" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0E0F0F" />
                    <stop offset="100%" stopColor="#22201E" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h3 className="card-title">Aether Chrono Dune</h3>
            <p className="card-subtitle">Sandblasted Titanium — Sand / Cream</p>
            <p className="card-description">
              Stripped of high gloss, the Dune's matte finish celebrates minimalist design. An understated organic cream strap pairs with sandblasted hardware.
            </p>
            <button className="card-cta">Configure</button>
          </div>

          {/* Card 3 — Aether Chrono Nuit */}
          <div
            className="collection-card"
            ref={(el) => setCardRef(el, 2)}
            style={{ '--card-delay': '300ms' }}
          >
            <span className="card-badge">DLC Edition</span>
            <div className="card-visual-wrapper">
              <svg className="watch-vector" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Watch Straps (Midnight/Black DLC theme) */}
                <path d="M75 15 L125 15 L120 45 L80 45 Z" fill="url(#strapGrad-nuit)" opacity="0.9" />
                <path d="M75 185 L125 185 L120 155 L80 155 Z" fill="url(#strapGrad-nuit)" opacity="0.9" />

                {/* Bezel Sapphire Blue Glow */}
                <circle cx="100" cy="100" r="58" fill="url(#nuitGlow)" opacity="0.35" />

                {/* Black DLC Case & Bezel */}
                <circle cx="100" cy="100" r="54" fill="#0A0B0C" stroke="#1F2429" strokeWidth="4.5" />
                <circle cx="100" cy="100" r="49" stroke="#C9A87C" strokeWidth="1" opacity="0.5" />

                {/* Dial Face */}
                <circle cx="100" cy="100" r="48" fill="url(#nuitDialGrad)" />

                {/* Watch Dial Markings */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="100"
                    y1="56"
                    x2="100"
                    y2="60"
                    stroke={deg % 90 === 0 ? "#C9A87C" : "rgba(15, 44, 76, 0.7)"}
                    strokeWidth={deg % 90 === 0 ? "1.5" : "1"}
                    transform={`rotate(${deg} 100 100)`}
                  />
                ))}

                {/* Sapphire Lens Reflection */}
                <path d="M60 70 Q100 50 140 70 Q100 45 60 70 Z" fill="rgba(15, 44, 76, 0.12)" />

                {/* Watch Hands */}
                <line x1="100" y1="100" x2="88" y2="70" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="100" y1="100" x2="120" y2="120" stroke="#C9A87C" strokeWidth="2" strokeLinecap="round" />
                <line x1="100" y1="100" x2="135" y2="78" stroke="#00d6ff" strokeWidth="1" strokeLinecap="round" />

                {/* Center Pin */}
                <circle cx="100" cy="100" r="3.5" fill="#C9A87C" />
                <circle cx="100" cy="100" r="1.5" fill="#0A0B0C" />

                {/* SVG Definitions */}
                <defs>
                  <radialGradient id="nuitGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0F2C4C" />
                    <stop offset="100%" stopColor="#0F2C4C" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="strapGrad-nuit" x1="75" y1="15" x2="125" y2="15" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#090B0D" />
                    <stop offset="50%" stopColor="#1A1D20" />
                    <stop offset="100%" stopColor="#090B0D" />
                  </linearGradient>
                  <linearGradient id="nuitDialGrad" x1="100" y1="52" x2="100" y2="148" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#030508" />
                    <stop offset="100%" stopColor="#0B131D" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h3 className="card-title">Aether Chrono Nuit</h3>
            <p className="card-subtitle">Black DLC Edition — Gold / Midnight Blue</p>
            <p className="card-description">
              Sleek Diamond-Like Carbon coating in obsidian black. Accents of midnight blue sapphire and gold connectors command the dark.
            </p>
            <button className="card-cta">Configure</button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default memo(CollectionsSection)
