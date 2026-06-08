/**
 * useImagePreloader — Phase 7B optimized
 *
 * Improvements:
 *   • Batched progress updates via requestAnimationFrame: avoids 123 individual
 *     React re-renders while preloading — only schedules a single state write
 *     per animation frame.
 *   • fetchpriority="high" on frame 001 (first LCP candidate).
 *   • img.decoding = 'async' on all frames (already present, kept).
 *   • Stable cleanup: aborts pending rAF on unmount.
 */
import { useState, useEffect, useRef } from 'react'

const TOTAL_FRAMES = 123

export function useImagePreloader() {
  const [progress, setProgress] = useState(0)
  const [isReady, setIsReady]   = useState(false)
  const imagesRef                = useRef([])

  useEffect(() => {
    let loadedCount = 0
    let rafId       = null
    const images    = new Array(TOTAL_FRAMES)

    // Batch: schedule one rAF-throttled state write per animation frame
    const flushProgress = () => {
      if (rafId !== null) return                // already queued
      rafId = requestAnimationFrame(() => {
        rafId = null
        const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100)
        setProgress(pct)

        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = images
          setIsReady(true)
        }
      })
    }

    const onLoad = () => {
      loadedCount++
      flushProgress()
    }

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img      = new Image()
      const frameNum = String(i).padStart(3, '0')
      img.src        = `/frames/ezgif-frame-${frameNum}.jpg`
      img.decoding   = 'async'

      // Give the very first frame fetch-priority so it paints ASAP (LCP hint)
      if (i === 1) img.fetchPriority = 'high'

      img.onload  = onLoad
      img.onerror = onLoad   // count errors — never stall the UI
      images[i - 1] = img
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return { images: imagesRef, progress, isReady }
}
