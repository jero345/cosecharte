import { useEffect, useRef } from 'react'
import { isMobile } from '../hooks/useIsMobile.js'

// Twinkling starfield + occasional shooting stars on a fixed canvas behind everything.
// Mirrors the original cosmos canvas: capped DPR, FPS-limited, paused when tab hidden.
export default function CosmosBackground() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    c.style.transform = 'translateZ(0)'
    const ctx = c.getContext('2d', { alpha: true, desynchronized: true })
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const mobile = isMobile()
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const FPS_LIMIT = mobile ? 24 : 30
    const COLORS = [
      '255,255,255',
      '255,200,220',
      '200,220,255',
      '255,54,164',
      '174,200,245',
      '220,179,108',
    ]

    let W = 0,
      H = 0,
      t = 0,
      lastFrame = 0,
      stars = [],
      shooting = [],
      rafId = null,
      running = true

    function resize() {
      W = window.innerWidth
      H = window.innerHeight
      c.width = Math.floor(W * dpr)
      c.height = Math.floor(H * dpr)
      c.style.width = `${W}px`
      c.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initStars()
    }

    function initStars() {
      const divisor = mobile ? 12000 : 4500
      const count = Math.floor((W * H) / divisor)
      stars = []
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.3 + 0.2,
          alpha: Math.random() * 0.6 + 0.3,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.005,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        })
      }
    }

    function draw(ts) {
      if (!running) return
      rafId = requestAnimationFrame(draw)
      if (ts - lastFrame < 1000 / FPS_LIMIT) return
      lastFrame = ts
      ctx.clearRect(0, 0, W, H)
      t += 0.018
      for (const s of stars) {
        const tw = Math.sin(t * s.speed * 40 + s.phase) * 0.3 + 0.7
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * tw, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.color},${s.alpha * tw})`
        ctx.fill()
      }
      if (Math.random() < (mobile ? 0.0008 : 0.0015)) {
        shooting.push({
          x: Math.random() * W * 0.7,
          y: Math.random() * H * 0.3,
          len: Math.random() * 100 + 50,
          alpha: 1,
          speed: Math.random() * 7 + 5,
        })
      }
      for (let j = shooting.length - 1; j >= 0; j--) {
        const ss = shooting[j]
        const g = ctx.createLinearGradient(ss.x, ss.y, ss.x + ss.len, ss.y + ss.len * 0.4)
        g.addColorStop(0, `rgba(255,255,255,${ss.alpha})`)
        g.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.strokeStyle = g
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(ss.x, ss.y)
        ctx.lineTo(ss.x + ss.len, ss.y + ss.len * 0.4)
        ctx.stroke()
        ss.x += ss.speed
        ss.y += ss.speed * 0.4
        ss.alpha -= 0.04
        if (ss.alpha <= 0) shooting.splice(j, 1)
      }
    }

    function start() {
      running = true
      if (!rafId) rafId = requestAnimationFrame(draw)
    }
    function stop() {
      running = false
      if (rafId) cancelAnimationFrame(rafId)
      rafId = null
    }

    let resizeT
    function onResize() {
      clearTimeout(resizeT)
      resizeT = setTimeout(resize, 150)
    }
    function onVis() {
      if (document.hidden) stop()
      else start()
    }
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVis)

    resize()
    if (prefersReduced) draw(performance.now())
    else start()

    return () => {
      stop()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <>
      <div className="cosmos-bg">
        <canvas id="cosmos-canvas" ref={ref} />
        <div className="cosmos-overlay" />
      </div>
      <div className="cosmos-nebulas" />
    </>
  )
}
