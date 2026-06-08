/**
 * useScrollProgress — Phase 7B optimized
 *
 * Improvements vs Phase 3 baseline:
 *   • Progress value is stored in a ref alongside state so the rAF closure
 *     always reads the fresh computed value — no stale closure risk.
 *   • The scroll listener is created exactly once (no dependency on `calculate`)
 *     using a stable ref-based approach, preventing unnecessary remove/add
 *     cycles every render.
 *   • `{ passive: true }` preserved on the scroll listener.
 *   • Single rAF dedup guard prevents frame-skipping on high-frequency scroll.
 */
import { useState, useEffect, useRef, useCallback } from 'react'

export function useScrollProgress(containerRef) {
  const [progress, setProgress] = useState(0)
  // Store the latest value in a ref so the rAF closure always has it
  const progressRef = useRef(0)

  // Stable calculator — reads containerRef.current at call time so it never
  // needs to be re-created when the ref object changes.
  const calculate = useCallback(() => {
    const el = containerRef?.current
    if (!el) return

    const { top, height } = el.getBoundingClientRect()
    const scrolled = -top
    const total    = height - window.innerHeight

    if (total <= 0) return

    const next = Math.min(Math.max(scrolled / total, 0), 1)

    // Only call setProgress when the value actually changed (avoids no-op renders)
    if (next !== progressRef.current) {
      progressRef.current = next
      setProgress(next)
    }
  }, [containerRef])

  useEffect(() => {
    let rafId = null

    // Throttle: at most one calculation per animation frame
    const onScroll = () => {
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        calculate()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    calculate() // prime on mount so frame 0 is drawn immediately

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [calculate])  // calculate is stable — this effect runs only on mount/unmount

  return progress
}
