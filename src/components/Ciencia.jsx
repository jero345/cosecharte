import { useReveal } from '../hooks/useReveal.js'

const CARDS = [
  {
    n: '01',
    title: 'El portal del sistema nervioso',
    body:
      'La hiperventilación controlada satura el cerebro de oxígeno y modifica el CO₂, generando estados expandidos de consciencia documentados: visiones, sensaciones corporales profundas, liberación emocional espontánea.',
  },
  {
    n: '02',
    title: 'El cerebro en otro canal',
    body:
      'Durante la práctica intensa, las ondas cerebrales migran de beta a theta — el mismo estado del sueño lúcido y la meditación profunda. Muchos reportan percepciones extracorporales, imágenes y revelaciones personales.',
  },
  {
    n: '03',
    title: 'Conexión entre lo Ancestral y lo contemporáneo',
    body:
      'El pranayama, el holotropic breathwork de Grof y las técnicas de Wim Hof apuntan al mismo territorio: un estado interior que existe más allá del pensamiento ordinario. La ciencia lo mide. La experiencia lo confirma.',
  },
]

export default function Ciencia() {
  const ref = useReveal()
  return (
    <section
      id="ciencia"
      ref={ref}
      className="reveal max-w-[1100px] mx-auto py-20 px-4 sm:px-6 rounded-3xl bg-white/[0.02]"
    >
      <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">La Ciencia Viva</p>
      <h2
        className="font-display text-crema leading-tight"
        style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
      >
        Parece magia.
        <br />
        Pero es <em className="not-italic text-verde-claro italic">bioquímica que puedes elegir.</em>
      </h2>
      <p className="text-[15px] sm:text-[16px] leading-relaxed text-crema/75 max-w-[600px] mt-4">
        Lo que los chamanes llamaban "viaje", los yoguis llamaban "samadhi" y los místicos
        llamaban "éxtasís" — la neurociencia lo está comenzando a cartografiar. Cosecharte
        vive en esa intersección.
      </p>
      <div className="mt-10 grid gap-5 grid-cols-1 md:[grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {CARDS.map((c) => (
          <Card key={c.n} {...c} />
        ))}
      </div>
    </section>
  )
}

function Card({ n, title, body }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="ciencia-card reveal bg-magenta/5 border border-magenta/20 rounded-2xl p-6 sm:p-7 transition-all hover:border-magenta hover:bg-magenta/10 hover:-translate-y-1"
      style={{ backdropFilter: 'blur(8px)' }}
    >
      <div className="font-display text-5xl text-verde-claro/60 leading-none mb-3">{n}</div>
      <div className="font-display text-xl text-crema mb-2.5">{title}</div>
      <div className="text-[14px] leading-relaxed text-crema/65">{body}</div>
    </div>
  )
}
