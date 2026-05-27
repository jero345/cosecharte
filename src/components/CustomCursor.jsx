import { useEffect, useRef } from 'react'
import { isTouchDevice } from '../hooks/useIsMobile.js'

// Two-layer custom cursor (dot + lerp-following ring) for desktop only.
// Adds .expand on hover over interactive elements. Also drops short-lived
// color particles behind the mouse for the psychedelic trail.
const HOVER_SELECTOR = 'a, button, .ciencia-card, .trece-card, .faq-q, .option-card'
const COLORS = ['#ff36a4', '#65c461', '#dcb36c', '#aec8f5', '#ffca57', '#9c0959']

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  useEffect(() => {
    if (isTouchDevice()) return
    const cursor = cursorRef.current
    const trail = trailRef.current
    if (!cursor || !trail) return

    document.documentElement.classList.add('has-custom-cursor')
    let mx = 0,
      my = 0,
      tx = 0,
      ty = 0,
      rafId,
      lastParticle = 0,
      activeParticles = 0

    function onMove(e) {
      mx = e.clientX
      my = e.clientY
      cursor.style.left = `${mx}px`
      cursor.style.top = `${my}px`

      // Particle trail (throttled, capped)
      const now = Date.now()
      if (now - lastParticle > 100 && activeParticles < 6) {
        lastParticle = now
        activeParticles++
        const p = document.createElement('div')
        p.className = 'cursor-particle'
        const color = COLORS[Math.floor(Math.random() * COLORS.length)]
        p.style.cssText = [
          `left:${e.clientX}px`,
          `top:${e.clientY}px`,
          `background:${color}`,
          `box-shadow:0 0 6px ${color}`,
          `margin-left:${Math.random() * 12 - 6}px`,
        ].join(';')
        document.body.appendChild(p)
        setTimeout(() => {
          if (p.parentNode) p.remove()
          activeParticles--
        }, 800)
      }
    }
    function animate() {
      tx += (mx - tx) * 0.12
      ty += (my - ty) * 0.12
      trail.style.left = `${tx}px`
      trail.style.top = `${ty}px`
      rafId = requestAnimationFrame(animate)
    }
    function expand() {
      cursor.classList.add('expand')
      trail.classList.add('expand')
    }
    function contract() {
      cursor.classList.remove('expand')
      trail.classList.remove('expand')
    }
    function onClick(e) {
      const ripple = document.createElement('div')
      ripple.className = 'ripple-effect'
      ripple.style.left = `${e.clientX}px`
      ripple.style.top = `${e.clientY}px`
      document.body.appendChild(ripple)
      setTimeout(() => ripple.parentNode && ripple.remove(), 800)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('click', onClick)
    rafId = requestAnimationFrame(animate)

    // Re-bind hover observers when DOM updates (sections mount after first paint)
    function bindHovers() {
      document.querySelectorAll(HOVER_SELECTOR).forEach((el) => {
        el.addEventListener('mouseenter', expand)
        el.addEventListener('mouseleave', contract)
      })
    }
    // Initial + after layout settles
    bindHovers()
    const t1 = setTimeout(bindHovers, 500)
    const t2 = setTimeout(bindHovers, 1500)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('click', onClick)
      if (rafId) cancelAnimationFrame(rafId)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <>
      <div id="custom-cursor" ref={cursorRef} />
      <div id="custom-cursor-trail" ref={trailRef} />
    </>
  )
}
