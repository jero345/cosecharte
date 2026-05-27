import { useReveal } from '../hooks/useReveal.js'

const INCLUYE = [
  '5 horas de inmersión guiada de respiración consciente e integración',
  'Materiales sensoriales de integración',
  'Comunidad post-evento (grupo privado)',
  'Guía de práctica personal en PDF',
  'Experiencia gastronómica',
  'Acceso al ecosistema Cosecharte',
]

export default function CtaFinal({ onOpen }) {
  const titleRef = useReveal()
  const boxRef = useReveal()
  return (
    <section id="cta-final" className="max-w-[700px] mx-auto py-20 px-4 sm:px-6 text-center">
      <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3 text-center">
        Estás a un paso de tu nueva versión
      </p>
      <h2
        ref={titleRef}
        className="reveal font-display text-crema leading-tight mb-8 text-center"
        style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
      >
        Una mañana que
        <br />
        <em className="italic text-verde-claro">puede cambiar cómo percibes todo lo demás.</em>
      </h2>
      <div
        ref={boxRef}
        className="reveal rounded-3xl p-7 sm:p-12 border border-magenta/25"
        style={{ background: 'rgba(5,4,8,0.7)', backdropFilter: 'blur(12px)' }}
      >
        <p className="text-[13px] tracking-[0.1em] text-crema/50 uppercase mb-2">Inversión</p>
        <div className="text-[13px] text-crema/50 tracking-[0.1em] uppercase mb-3">
          📅 14 de Junio &nbsp;·&nbsp; 10:00 AM &nbsp;·&nbsp; Guarne, Antioquia
        </div>
        <div className="font-display text-[42px] sm:text-[56px] text-crema leading-none mb-1.5">
          <span className="text-[24px] opacity-60">COP </span>647.000
        </div>

        <div className="inline-flex items-center gap-2 bg-verde-claro/10 border border-verde-claro/35 rounded-full px-4 py-1.5 my-1.5">
          <div className="w-2 h-2 rounded-full bg-verde-claro" />
          <span className="text-[12px] text-verde-claro tracking-wider uppercase">
            Suscriptores Cosecharte
          </span>
        </div>

        <div className="font-display text-[36px] sm:text-[42px] text-verde-claro leading-none mb-1">
          COP 397.000
        </div>
        <p className="text-[12px] text-crema/45 mb-5">
          ¿Eres suscriptor? Escríbenos para recibir tu código de descuento.
        </p>

        <div className="my-6 max-w-[380px] mx-auto text-left flex flex-col gap-2.5">
          {INCLUYE.map((line) => (
            <div key={line} className="flex items-start gap-2.5 text-[14px] text-crema/75">
              <div className="w-1.5 h-1.5 rounded-full bg-verde-claro flex-shrink-0 mt-1.5" />
              <span>{line}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onOpen}
          className="breath-glow bg-magenta text-black font-medium text-[16px] px-10 py-4 rounded-full border-none cursor-pointer transition-transform hover:-translate-y-0.5"
          style={{ boxShadow: '0 0 32px rgba(255,54,164,0.4)' }}
        >
          Reservar mi espacio →
        </button>
        <p className="text-[12px] text-crema/40 mt-4">
          Proceso de selección personalizado
          <br />
          Un creador de Cosecharte te contactará en máximo 3 días hábiles
        </p>
      </div>
    </section>
  )
}
