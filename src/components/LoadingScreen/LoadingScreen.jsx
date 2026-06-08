/**
 * LoadingScreen — Phase 3 Part B
 *
 * Receives `progress` (0-100) and `isReady` (boolean) from App.jsx,
 * which in turn reads from useImagePreloader.
 *
 * Behaviour:
 * - Full-screen black overlay, z-index 9999
 * - Gold progress bar fills as frames load
 * - Fades out on `isReady`; unmounts after fade completes
 * - Body scroll is locked until `isReady`
 */
import { useEffect, useState } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen({ progress = 0, isReady = false }) {
  const [isMounted, setIsMounted] = useState(true)

  // Lock / unlock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Unlock scroll as soon as ready, then unmount after fade
  useEffect(() => {
    if (isReady) {
      document.body.style.overflow = ''
      // Wait for the CSS fade-out transition (1 s) before unmounting
      const timer = setTimeout(() => setIsMounted(false), 1100)
      return () => clearTimeout(timer)
    }
  }, [isReady])

  if (!isMounted) return null

  const displayPct = Math.round(progress)

  return (
    <div
      className={`loading-screen${isReady ? ' fade-out' : ''}`}
      role="progressbar"
      aria-valuenow={displayPct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Loading Aether Chrono experience"
    >
      <div className="loading-brand">
        <div className="loading-logo">Aether Chrono</div>
        <div className="loading-tagline">Time, refined.</div>
      </div>

      <div className="loading-progress-container">
        <div className="progress-bar-wrapper">
          <div
            className="progress-bar-fill"
            style={{ width: `${displayPct}%` }}
          />
        </div>
        <div className="loading-status-group">
          <span className="loading-status-text">
            {isReady ? 'Ready' : 'Calibrating sensors…'}
          </span>
          <span className="loading-percentage">{displayPct}%</span>
        </div>
      </div>
    </div>
  )
}
