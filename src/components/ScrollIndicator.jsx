import { useEffect, useState } from 'react'

// Right-side scroll-spy dots. Smooth-scrolls to a section and highlights the
// dot whose section is currently in view.
const DOTS = [
  { id: 'hero', title: 'Inicio' },
  { id: 'espejo', title: 'Espejo' },
  { id: 'ciencia', title: 'Ciencia' },
  { id: 'timeline', title: 'Timeline' },
  { id: 'ecosistema', title: 'Ecosistema' },
  { id: 'video-corto', title: 'Video' },
  { id: 'los13', title: 'Los 13' },
  { id: 'cta-final', title: 'Reservar' },
]

export default function ScrollIndicator() {
  const [active, setActive] = useState('hero')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { threshold: 0.4 },
    )
    DOTS.forEach((d) => {
      const el = document.getElementById(d.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  function go(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="scroll-indicator">
      {DOTS.map((d) => (
        <div
          key={d.id}
          title={d.title}
          onClick={() => go(d.id)}
          className={`scroll-dot${active === d.id ? ' active' : ''}`}
        />
      ))}
    </div>
  )
}
