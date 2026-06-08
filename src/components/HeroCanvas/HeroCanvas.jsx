/**
 * HeroCanvas — Phase 3 complete (Part A styling + Part B logic)
 *
 * Props:
 *   images  {React.MutableRefObject<HTMLImageElement[]>}  — from useImagePreloader
 *   isReady {boolean}                                     — all 123 frames loaded
 *
 * Part B responsibilities:
 *   ✓ Canvas drawImage inside requestAnimationFrame loop
 *   ✓ frame index = Math.floor(progress * 122)   (0-indexed → 0 … 122)
 *   ✓ Skip redraw when frame index hasn't changed
 *   ✓ 5 beat text overlays keyed to scroll thresholds
 *   ✓ object-fit: cover image scaling on canvas
 *   ✓ Debounced resize handler (100 ms)
 *   ✓ will-change + translateZ(0) handled in HeroCanvas.css
 *   ✓ Wrapped in React.memo to prevent unnecessary re-renders
 */
import { useRef, useEffect, useState, useCallback, memo } from 'react'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import './HeroCanvas.css'

// ─── beat ranges ──────────────────────────────────────────────────────────────
const BEATS = [
  { id: 1, start: 0,    end: 0.15 },
  { id: 2, start: 0.15, end: 0.40 },
  { id: 3, start: 0.40, end: 0.65 },
  { id: 4, start: 0.65, end: 0.85 },
  { id: 5, start: 0.85, end: 1.01 },
]

function beatFor(p) {
  for (const b of BEATS) if (p >= b.start && p < b.end) return b.id
  return 5
}

// ─── HeroCanvas ───────────────────────────────────────────────────────────────
const HeroCanvas = memo(function HeroCanvas({ images, isReady }) {
  const wrapperRef         = useRef(null)
  const canvasRef          = useRef(null)
  const lastFrameRef       = useRef(-1)    // frame skip guard
  const rafRef             = useRef(null)
  const scrollProgressRef  = useRef(0)     // live progress ref for rAF closure
  const scrollProgress     = useScrollProgress(wrapperRef)
  const [activeBeat, setActiveBeat] = useState(1)

  // Mirror scroll progress into the ref so the rAF loop always has fresh data
  // without needing to redeclare the loop effect
  useEffect(() => {
    scrollProgressRef.current = scrollProgress
  })

  // ── Keep beat state in sync with scroll ────────────────────────────────
  const updateBeat = useCallback((p) => {
    const next = beatFor(p)
    setActiveBeat((prev) => prev !== next ? next : prev)
  }, [])

  useEffect(() => {
    updateBeat(scrollProgress)
  }, [scrollProgress, updateBeat])

  // ── canvas draw loop (runs only after images are ready) ──────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !isReady || !images?.current?.length) return

    const ctx = canvas.getContext('2d')

    // Set canvas intrinsic resolution to physical pixels
    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w   = canvas.clientWidth
      const h   = canvas.clientHeight
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width  = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)  // reset transform then scale
        lastFrameRef.current = -1  // force redraw after resize
      }
    }

    let resizeTimer = null
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(syncSize, 100)
    }

    syncSize()
    window.addEventListener('resize', onResize, { passive: true })

    // Cover-fill draw helper
    const drawFrame = (frameIndex) => {
      const img = images.current[frameIndex]
      if (!img?.complete || img.naturalWidth === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const vw  = canvas.clientWidth
      const vh  = canvas.clientHeight

      // object-fit: cover
      const scale = Math.max(vw / img.naturalWidth, vh / img.naturalHeight)
      const dw    = img.naturalWidth  * scale
      const dh    = img.naturalHeight * scale
      const dx    = (vw - dw) / 2
      const dy    = (vh - dh) / 2

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, dx * dpr, dy * dpr, dw * dpr, dh * dpr)
    }

    // rAF loop — reads from scrollProgressRef so it always has the latest
    // value without the loop being redeclared every render
    const loop = () => {
      const idx = Math.min(Math.floor(scrollProgressRef.current * 122), 122)
      if (idx !== lastFrameRef.current) {
        drawFrame(idx)
        lastFrameRef.current = idx
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
      clearTimeout(resizeTimer)
    }
    // scrollProgressRef is a ref — safe to omit from deps; rAF reads the live value
  }, [isReady, images]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      ref={wrapperRef}
      className="hero-canvas-wrapper"
      id="hero"
      aria-label="Hero scroll sequence"
    >
      <div className="hero-canvas-sticky">
        {/* ── Canvas ──────────────────────────────────────────────── */}
        <canvas
          ref={canvasRef}
          className="hero-canvas-el"
          aria-hidden="true"
        />

        {/* ── Vignette overlay ─────────────────────────────────────── */}
        <div className="hero-canvas-overlay" aria-hidden="true" />

        {/* ════ BEAT 1 — Hero Intro  (0–15%)  centred ════════════════ */}
        <div
          className={`hero-beat align-center${activeBeat === 1 ? ' active' : ''}`}
          aria-hidden={activeBeat !== 1}
        >
          <div className="beat-content">
            <h1
              className="text-gradient-gold"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--fs-display)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              Aether Chrono
            </h1>
            <div className="beat-subtitle">Time, refined.</div>
            <p>
              Flagship titanium smart watch — precision engineering meets wearable intelligence.
            </p>
          </div>
        </div>

        {/* ════ BEAT 2 — Engineering Reveal  (15–40%)  left ═══════════ */}
        <div
          className={`hero-beat align-left${activeBeat === 2 ? ' active' : ''}`}
          aria-hidden={activeBeat !== 2}
        >
          <div className="beat-content">
            <h2 className="text-gradient-titanium">
              Precision‑engineered<br />for every moment.
            </h2>
            <p>Brushed titanium case. Sapphire crystal display. Aerospace‑grade components.</p>
            <p style={{ color: 'var(--color-white-60)' }}>
              Every element balanced for weight, durability, and elegance.
            </p>
          </div>
        </div>

        {/* ════ BEAT 3 — Health & Sensors  (40–65%)  right ════════════ */}
        <div
          className={`hero-beat align-right${activeBeat === 3 ? ' active' : ''}`}
          aria-hidden={activeBeat !== 3}
        >
          <div className="beat-content">
            <h2 className="text-gradient-gold">
              Intelligent sensing,<br />invisibly integrated.
            </h2>
            <ul className="beat-list" role="list">
              <li className="beat-list-item">
                <span className="beat-list-indicator" aria-hidden="true" />
                <span>Multi‑LED optical heart rate monitor.</span>
              </li>
              <li className="beat-list-item">
                <span className="beat-list-indicator" aria-hidden="true" />
                <span>Skin temperature &amp; SpO₂ sensors.</span>
              </li>
              <li className="beat-list-item">
                <span className="beat-list-indicator" aria-hidden="true" />
                <span>Real‑time health metrics – no compromises on design.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ════ BEAT 4 — Display & Battery  (65–85%)  left ════════════ */}
        <div
          className={`hero-beat align-left${activeBeat === 4 ? ' active' : ''}`}
          aria-hidden={activeBeat !== 4}
        >
          <div className="beat-content">
            <h2 className="text-gradient-titanium">
              Brilliant display.<br />All‑day energy.
            </h2>
            <p>Edge‑to‑edge AMOLED – vivid, power‑efficient, always readable.</p>
            <p style={{ color: 'var(--color-white-60)' }}>
              Fast wireless charging. Days of use on a single charge.
            </p>
          </div>
        </div>

        {/* ════ BEAT 5 — CTA  (85–100%)  centred ══════════════════════ */}
        <div
          className={`hero-beat align-center${activeBeat === 5 ? ' active' : ''}`}
          aria-hidden={activeBeat !== 5}
        >
          <div className="beat-content">
            <h2
              className="text-gradient-gold"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}
            >
              Wear the future.<br />Feel the heritage.
            </h2>
            <p style={{ color: 'var(--color-white-95)', letterSpacing: '0.05em' }}>
              Aether Chrono – for those who demand more from time.
            </p>
            <div className="cta-group">
              <button
                className="btn-primary"
                aria-label="Discover Aether Chrono"
                onClick={() =>
                  document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Discover Aether Chrono
              </button>
              <button
                className="btn-secondary"
                aria-label="Explore Engineering"
                onClick={() =>
                  document.querySelector('#technology')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explore Engineering
              </button>
            </div>
            <div className="micro-copy">Titanium. Sapphire. Intelligence.</div>
          </div>
        </div>

      </div>
    </section>
  )
})

export default HeroCanvas
