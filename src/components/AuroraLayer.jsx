import { useEffect, useRef } from 'react'
import { isTouchDevice } from '../hooks/useIsMobile.js'

// Big soft radial gradients that follow the mouse on desktop, throttled to ~10fps.
// On touch devices we render the static defaults from CSS.
export default function AuroraLayer() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || isTouchDevice()) return
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let last = 0
    let rafId

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    function tick(ts) {
      if (ts - last > 100) {
        last = ts
        const px = ((mouseX / window.innerWidth) * 100).toFixed(1)
        const py = ((mouseY / window.innerHeight) * 100).toFixed(1)
        const bx = (100 - px * 0.7).toFixed(1)
        const by = (100 - py * 0.5).toFixed(1)
        el.style.setProperty('--ax', `${px}%`)
        el.style.setProperty('--ay', `${py}%`)
        el.style.setProperty('--bx', `${bx}%`)
        el.style.setProperty('--by', `${by}%`)
        el.style.setProperty('--cx', `${(parseFloat(px) + parseFloat(bx)) / 2}%`)
        el.style.setProperty('--cy', `${(parseFloat(py) + parseFloat(by)) / 2}%`)
      }
      rafId = requestAnimationFrame(tick)
    }
    document.addEventListener('mousemove', onMove)
    rafId = requestAnimationFrame(tick)
    return () => {
      document.removeEventListener('mousemove', onMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])
  return <div className="aurora-layer" ref={ref} />
}
