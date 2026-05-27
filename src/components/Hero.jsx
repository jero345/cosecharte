import { useEffect, useRef } from 'react'
import { IMG, HERO_VIDEO } from '../assets.js'
import { isMobile } from '../hooks/useIsMobile.js'

const YT_URL =
  'https://www.youtube.com/embed/5TxpV6qBduI?autoplay=1&mute=1&loop=1&playlist=5TxpV6qBduI&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&start=3&iv_load_policy=3&disablekb=1&fs=0&color=white'

export default function Hero() {
  const videoRef = useRef(null)
  const iframeRef = useRef(null)
  const imgRef = useRef(null)
  const heroRef = useRef(null)

  useEffect(() => {
    const mobile = isMobile()
    if (mobile) {
      // Mobile: HTML5 inline video, no YouTube iframe (saves bandwidth)
      const v = videoRef.current
      if (!v) return
      const start = () => {
        v.muted = true
        v.src = HERO_VIDEO
        v.load()
        v.play().catch(() => {
          // iOS Safari sometimes needs a touch first
          document.addEventListener(
            'touchstart',
            () => v.play().catch(() => {}),
            { once: true },
          )
        })
      }
      if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 1000 })
      else setTimeout(start, 300)
    } else {
      // Desktop: defer YouTube iframe to avoid blocking first paint
      const t = setTimeout(() => {
        const f = iframeRef.current
        if (f && f.dataset.src) f.src = f.dataset.src
      }, 1500)
      return () => clearTimeout(t)
    }
  }, [])

  // Mouse parallax + scroll parallax on the hero image
  useEffect(() => {
    const img = imgRef.current
    const hero = heroRef.current
    if (!img || !hero) return
    function onMouseMove(e) {
      const r = hero.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return
      const x = (e.clientX / window.innerWidth - 0.5) * 18
      const y = (e.clientY / window.innerHeight - 0.5) * 12
      img.style.transform = `translate(${x}px, ${y}px) scale(1.02)`
    }
    function onScroll() {
      const scrolled = window.scrollY
      const heroH = hero.offsetHeight
      if (scrolled < heroH) {
        img.style.transform = `translateY(${scrolled * 0.06}px)`
      }
    }
    document.addEventListener('mousemove', onMouseMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center px-6 pt-44 pb-20 hero-bottom-border"
    >
      {/* Background video */}
      <div className="hero-video-bg">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-cover z-0 hidden md:hidden max-md:block"
        />
        <iframe
          ref={iframeRef}
          src="about:blank"
          data-src={YT_URL}
          frameBorder="0"
          loading="lazy"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="hidden md:block"
        />
        <div className="hero-video-overlay" />
      </div>

      {/* Breathing rings */}
      <div className="breath-ring pointer-events-none" style={{ width: 320, height: 320 }} />
      <div
        className="breath-ring pointer-events-none"
        style={{ width: 440, height: 440, animationDelay: '0.4s', animationDuration: '4.3s' }}
      />
      <div
        className="breath-ring pointer-events-none"
        style={{ width: 560, height: 560, animationDelay: '0.8s', animationDuration: '4.6s' }}
      />

      <div className="relative z-10 inline-block bg-magenta/10 border border-magenta text-magenta text-[11px] tracking-[0.15em] uppercase px-4 py-1.5 rounded-full breath-border">
        14 de Junio · Guarne, Antioquia · Cosecharte
      </div>

      <h1
        className="relative z-10 mt-7 font-display text-crema leading-none"
        style={{ fontSize: 'clamp(38px, 10vw, 96px)' }}
      >
        <em className="italic text-magenta">Respira</em>
        <span
          className="block font-normal opacity-85 mt-1"
          style={{ fontSize: 'clamp(22px, 5vw, 54px)' }}
        >
          Y cruza el umbral
        </span>
        <span
          className="block font-normal italic text-verde-claro mt-1.5"
          style={{ fontSize: 'clamp(16px, 3.5vw, 38px)' }}
        >
          retiro de Inmersión Psicoespiritual.
        </span>
      </h1>

      <p
        className="relative z-10 max-w-[520px] mx-auto mt-6 text-crema/70 leading-relaxed px-2"
        style={{ fontSize: 'clamp(14px, 2vw, 18px)' }}
      >
        Una experiencia íntima de respiración, expansión e integración diseñada para
        reconectar contigo mismo desde el cuerpo, la emoción y la consciencia.
      </p>

      <div className="relative z-10 mt-9 flex gap-3.5 flex-wrap items-center justify-center max-md:flex-col w-full max-md:max-w-[320px]">
        <a
          href="#cta-final"
          className="btn-primary breath-glow bg-magenta text-black font-medium text-[15px] px-9 py-4 rounded-full transition-transform hover:-translate-y-0.5 max-md:w-full text-center"
          style={{ boxShadow: '0 0 32px rgba(255,54,164,0.4)' }}
        >
          Reservar mi espacio
        </a>
        <a
          href="#timeline"
          className="border border-crema/40 text-crema text-[15px] px-8 py-3.5 rounded-full hover:border-crema hover:bg-crema/10 transition-colors max-md:w-full text-center"
        >
          Ver la experiencia
        </a>
      </div>

      <p className="relative z-10 mt-5 text-[13px] tracking-wider text-verde-claro flex flex-wrap justify-center gap-1.5">
        14 de Junio · Guarne, Antioquia · Solo&nbsp;
        <span className="text-amarillo font-medium">13 participantes</span>
      </p>

      <div className="relative z-10 mt-12 magnetic-wrap" id="mag-hero">
        <img
          ref={imgRef}
          src={IMG.heroFigure}
          alt="Respiración consciente Cosecharte"
          className="hero-img-glow"
          style={{ width: 'min(340px, 70vw)' }}
        />
      </div>
    </div>
  )
}
