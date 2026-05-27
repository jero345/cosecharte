import { useEffect, useRef } from 'react'
import { isMobile } from '../hooks/useIsMobile.js'

// Static-ish film grain layer. Refreshes a few times a second on desktop for
// the organic feel; on mobile / reduced-motion we paint once to save battery.
export default function GrainOverlay() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return
    const mobile = isMobile()
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timeoutId
    let resizeT

    function paint() {
      const w = window.innerWidth || 1
      const h = window.innerHeight || 1
      const scale = mobile ? 0.5 : 1
      canvas.width = Math.floor(w * scale)
      canvas.height = Math.floor(h * scale)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      const img = ctx.createImageData(canvas.width, canvas.height)
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255
        img.data[i] = v
        img.data[i + 1] = v
        img.data[i + 2] = v
        img.data[i + 3] = Math.random() * 30 + 10
      }
      ctx.putImageData(img, 0, 0)
      if (!mobile && !prefersReduced) timeoutId = setTimeout(paint, 250)
    }

    const start = () => {
      if (window.requestIdleCallback) requestIdleCallback(paint, { timeout: 800 })
      else timeoutId = setTimeout(paint, 400)
    }
    start()

    function onResize() {
      clearTimeout(resizeT)
      resizeT = setTimeout(paint, 250)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      clearTimeout(timeoutId)
      clearTimeout(resizeT)
    }
  }, [])
  return <canvas id="grain-overlay" ref={ref} />
}
