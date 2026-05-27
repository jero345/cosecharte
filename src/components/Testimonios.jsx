import { useEffect, useRef, useState } from 'react'
import { TESTIMONIO_POSTERS } from '../assets.js'

const ITEMS = [
  { name: 'Naty', role: 'Experiencia consciente', src: 'https://respira.cosecharte.com/t_naty.mp4' },
  { name: 'Lau', role: 'Expansión personal', src: 'https://respira.cosecharte.com/t_lau.mp4' },
  { name: 'Cami', role: 'Respiración consciente', src: 'https://respira.cosecharte.com/t_cami.mp4' },
  { name: 'Caro', role: 'Comunidad con propósito', src: 'https://respira.cosecharte.com/t_caro.mp4' },
  { name: 'Lore', role: 'NeoNaturaleza', src: 'https://respira.cosecharte.com/t_lore.mp4' },
  { name: 'Aleja', role: 'VIVENCIA PROFUNDA', src: 'https://respira.cosecharte.com/t_aleja.mp4' },
  { name: 'Cata', role: 'TRANSFORMACIÓN', src: 'https://respira.cosecharte.com/t_cata.mp4' },
  { name: 'Santi', role: 'EXPANSIÓN', src: 'https://respira.cosecharte.com/t_santi.mp4' },
  { name: 'Vivi', role: 'INTEGRACIÓN', src: 'https://respira.cosecharte.com/t_vivi.mp4' },
]

export default function Testimonios() {
  const trackRef = useRef(null)
  const wrapRef = useRef(null)
  const videoRefs = useRef([])
  const [pos, setPos] = useState(0)
  const [activeIdx, setActiveIdx] = useState(-1)

  // Translate the track based on first card width + gap (read live from DOM
  // so mobile layout switch doesn't desync).
  function getCardWidth() {
    const card = trackRef.current?.querySelector('.test-card')
    const track = trackRef.current
    if (!card) return 240
    let gap = 20
    if (track) {
      const cs = window.getComputedStyle(track)
      const g = parseFloat(cs.gap || cs.columnGap || cs.rowGap || '20')
      if (!Number.isNaN(g) && g >= 0) gap = g
    }
    return card.offsetWidth + gap
  }

  useEffect(() => {
    const t = trackRef.current
    if (!t) return
    t.style.transform = `translateX(-${pos * getCardWidth()}px)`
  }, [pos])

  // Re-apply translate on resize (card width changes between mobile/desktop)
  useEffect(() => {
    const onResize = () => {
      const t = trackRef.current
      if (!t) return
      t.style.transform = `translateX(-${pos * getCardWidth()}px)`
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [pos])

  // Touch swipe
  useEffect(() => {
    const w = wrapRef.current
    if (!w) return
    let startX = 0
    function onStart(e) {
      startX = e.touches[0].clientX
    }
    function onEnd(e) {
      const dx = e.changedTouches[0].clientX - startX
      if (Math.abs(dx) > 50) {
        if (dx < 0) setPos((p) => Math.min(p + 1, ITEMS.length - 1))
        else setPos((p) => Math.max(p - 1, 0))
      }
    }
    w.addEventListener('touchstart', onStart, { passive: true })
    w.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      w.removeEventListener('touchstart', onStart)
      w.removeEventListener('touchend', onEnd)
    }
  }, [])

  function play(idx) {
    // Pause everything except target
    videoRefs.current.forEach((v, i) => {
      if (i !== idx && v) v.pause()
    })
    const v = videoRefs.current[idx]
    if (!v) return
    if (v.paused) {
      const tryPlay = () => {
        v.muted = false
        v.volume = 1
        v.play()
          .then(() => {
            setActiveIdx(idx)
            setPos(idx)
          })
          .catch(() => {
            // Browser refused unmuted autoplay — fall back to muted
            v.muted = true
            v.play()
              .then(() => {
                setActiveIdx(idx)
                setPos(idx)
              })
              .catch(() => {})
          })
      }
      if (v.readyState >= 2) tryPlay()
      else {
        v.load()
        v.addEventListener('canplay', tryPlay, { once: true })
        setTimeout(tryPlay, 3000)
      }
    } else {
      v.pause()
      setActiveIdx(-1)
    }
  }

  return (
    <section id="testimonios" className="overflow-hidden py-20">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">Voces reales</p>
          <h2
            className="font-display text-crema leading-tight"
            style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
          >
            Lo que dicen quienes
            <br />
            <em className="italic text-verde-claro">ya lo vivieron.</em>
          </h2>
          <p className="text-[15px] text-crema/60 mt-3 max-w-[480px] mx-auto">
            Escucha algunas de las experiencias compartidas después de la inmersión.
          </p>
        </div>

        <div ref={wrapRef} className="relative overflow-hidden py-5">
          <div ref={trackRef} className="carousel-track">
            {ITEMS.map((it, idx) => (
              <div
                key={it.name}
                onClick={() => play(idx)}
                className={`test-card ${activeIdx === idx ? 'active' : ''}`}
              >
                <video
                  ref={(el) => (videoRefs.current[idx] = el)}
                  className="test-video"
                  preload="none"
                  playsInline
                  poster={TESTIMONIO_POSTERS[idx]}
                  onEnded={() => setActiveIdx(-1)}
                >
                  <source src={it.src} type="video/mp4" />
                </video>
                {activeIdx !== idx && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-t-2xl transition-opacity pointer-events-none">
                    <div
                      className="w-13 h-13 rounded-full bg-magenta/90 flex items-center justify-center"
                      style={{
                        width: 52,
                        height: 52,
                        boxShadow: '0 0 24px rgba(255,54,164,.6)',
                      }}
                    >
                      <div
                        style={{
                          width: 0,
                          height: 0,
                          borderTop: '9px solid transparent',
                          borderBottom: '9px solid transparent',
                          borderLeft: '16px solid #000',
                          marginLeft: 3,
                        }}
                      />
                    </div>
                  </div>
                )}
                <div
                  className="px-3.5 py-3"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(26,23,40,.95), rgba(13,11,18,.98))',
                  }}
                >
                  <div className="font-display text-[14px] text-crema mb-1">{it.name}</div>
                  <div className="text-[11px] text-magenta/80 tracking-wider uppercase">
                    {it.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-7">
          <button
            onClick={() => setPos((p) => (p > 0 ? p - 1 : ITEMS.length - 1))}
            className="w-10 h-10 rounded-full bg-magenta/10 border border-magenta/25 text-magenta text-lg flex items-center justify-center hover:bg-magenta/20 hover:border-magenta/50 transition-all"
            style={{ boxShadow: 'none' }}
            aria-label="Anterior"
          >
            ←
          </button>
          <div className="flex gap-2 items-center">
            {ITEMS.map((_, i) => (
              <div
                key={i}
                onClick={() => setPos(i)}
                className={`w-1.5 h-1.5 rounded-full border cursor-pointer transition-all ${
                  i === pos
                    ? 'bg-magenta scale-150 border-magenta/30'
                    : 'bg-magenta/25 border-magenta/30'
                }`}
                style={i === pos ? { boxShadow: '0 0 8px rgba(255,54,164,.8)' } : undefined}
              />
            ))}
          </div>
          <button
            onClick={() => setPos((p) => (p < ITEMS.length - 1 ? p + 1 : 0))}
            className="w-10 h-10 rounded-full bg-magenta/10 border border-magenta/25 text-magenta text-lg flex items-center justify-center hover:bg-magenta/20 hover:border-magenta/50 transition-all"
            aria-label="Siguiente"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
