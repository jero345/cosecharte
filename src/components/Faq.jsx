import { useState } from 'react'
import { useReveal } from '../hooks/useReveal.js'

const ITEMS = [
  {
    q: '¿Necesito experiencia previa en meditación o yoga?',
    a:
      'No. La práctica está diseñada para cualquier persona independientemente de su experiencia. El facilitador adapta la guía a cada grupo. Si puedes respirar, puedes participar.',
  },
  {
    q: '¿Qué significa semipersonalizado?',
    a:
      'Con 13 personas, el facilitador puede ver a todos en la sala durante la práctica, ajustar el ritmo y responder a lo que emerge de forma genuina. No es un taller masivo con protocolo fijo.',
  },
  {
    q: '¿Es seguro? ¿Hay contraindicaciones?',
    a:
      'La respiración consciente guiada es segura para la gran mayoría de personas. Antes del evento te enviaremos un formulario breve para identificar si hay alguna condición que requiera adaptación.',
  },
  {
    q: '¿Qué debo llevar?',
    a:
      'Ropa cómoda. Ganas de estar presente. Todo lo demás lo ponemos nosotros — materiales, música, espacio, acompañamiento.',
  },
  {
    q: '¿Tiene algo que ver con hongos psicodélicos?',
    a:
      'No. Esta experiencia es de respiración consciente — no hay ninguna sustancia involucrada. Cosecharte también trabaja con hongos funcionales y medicinales, pero esta experiencia usa únicamente la respiración como herramienta.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(null)
  const ref = useReveal()
  return (
    <section
      id="faq"
      className="section-active-glow max-w-[680px] mx-auto py-16 px-4 sm:px-6"
    >
      <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3 text-center">
        Preguntas
      </p>
      <h2
        ref={ref}
        className="reveal font-display text-crema leading-tight mb-8 text-[28px] sm:text-[32px] text-center"
      >
        Lo que suelen preguntar
      </h2>
      {ITEMS.map((it, i) => (
        <div key={it.q} className={`faq-item ${open === i ? 'open' : ''}`}>
          <div
            className="faq-q"
            onClick={() => setOpen(open === i ? null : i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setOpen(open === i ? null : i)
              }
            }}
          >
            <span>{it.q}</span>
            <span className="icon">+</span>
          </div>
          <div className="faq-a">{it.a}</div>
        </div>
      ))}
    </section>
  )
}
