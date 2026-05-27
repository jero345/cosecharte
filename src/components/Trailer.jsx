import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal.js'

const SRC = 'https://www.youtube.com/embed/5TxpV6qBduI?rel=0&modestbranding=1&color=white'

export default function Trailer() {
  const wrapRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!wrapRef.current) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setLoaded(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0.1 },
    )
    io.observe(wrapRef.current)
    return () => io.disconnect()
  }, [])

  const titleRef = useReveal()
  return (
    <section
      id="video-completo"
      className="text-center max-w-[900px] mx-auto py-20 px-4 sm:px-6"
    >
      <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">El Tráiler</p>
      <h2
        ref={titleRef}
        className="reveal font-display text-crema leading-tight mb-2"
        style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
      >
        Mira lo que
        <br />
        <em className="italic text-verde-claro">se vive adentro.</em>
      </h2>
      <div ref={wrapRef} className="video-wrapper mt-9">
        {loaded && (
          <iframe
            src={SRC}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Tráiler Cosecharte"
          />
        )}
      </div>
    </section>
  )
}
