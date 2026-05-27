import { useReveal } from '../hooks/useReveal.js'

export default function Los13() {
  const ref = useReveal()
  return (
    <section id="los13" className="text-center max-w-[1100px] mx-auto py-20 px-4 sm:px-6">
      <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">Los 13</p>
      <h2
        className="font-display text-crema leading-tight"
        style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
      >
        Una comunidad
        <br />
        <em className="italic text-verde-claro">con propósito.</em>
      </h2>
      <div
        ref={ref}
        className="reveal mt-12 text-center mx-auto p-8 rounded-3xl border border-magenta/20"
        style={{ background: 'rgba(5,4,8,.6)', backdropFilter: 'blur(10px)' }}
      >
        <div
          className="font-display text-magenta leading-none"
          style={{
            fontSize: 'clamp(72px, 14vw, 96px)',
            animation: 'numGlow 2s ease-in-out infinite',
            textShadow:
              '0 0 30px rgba(255,54,164,.9), 0 0 60px rgba(255,54,164,.5), 0 0 100px rgba(255,54,164,.25)',
          }}
        >
          13
        </div>
        <div className="text-[13px] text-crema/60 mt-2">participantes por inmersión</div>
      </div>
    </section>
  )
}
