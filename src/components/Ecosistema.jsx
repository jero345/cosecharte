import { useReveal } from '../hooks/useReveal.js'
import { IMG } from '../assets.js'

const PILLS = [
  { label: 'Reino Fungi', color: 'text-magenta border-magenta' },
  { label: 'Biotecnología', color: 'text-verde-claro border-verde-claro' },
  { label: 'Arte', color: 'text-azul-claro border-azul-claro' },
  { label: 'Consciencia', color: 'text-amarillo border-amarillo' },
  { label: 'Comunidad', color: 'text-dorado border-dorado' },
]

export default function Ecosistema() {
  const ref = useReveal()
  return (
    <section
      id="ecosistema"
      className="section-active-glow max-w-[1100px] mx-auto py-20 px-4 sm:px-6 grid gap-12 md:gap-15 grid-cols-1 md:grid-cols-2 items-center overflow-hidden"
    >
      <div className="text-center order-first md:order-none">
        <img
          loading="lazy"
          src={IMG.ecoFigure}
          alt="Comunidad Cosecharte"
          className="eco-img-glow mx-auto block object-contain"
          style={{ width: 'min(320px, 85%)', maxHeight: 380 }}
        />
      </div>
      <div ref={ref} className="reveal">
        <p className="text-[11px] tracking-[0.15em] uppercase text-verde-claro mb-3">
          El Ecosistema
        </p>
        <h2
          className="font-display text-crema leading-tight"
          style={{ fontSize: 'clamp(26px, 4vw, 42px)' }}
        >
          Un laboratorio
          <br />
          <em className="italic text-verde-claro">vivo detrás.</em>
        </h2>
        <p className="text-[15px] leading-relaxed text-crema/75 max-w-[600px] mt-4">
          Cosecharte es un laboratorio vivo y un ecosistema para creadores que nace en
          Colombia. Exploramos la intersección entre hongos, biotecnología, estados
          expandidos de consciencia, arte y comunidad. Lo llamamos NeoNaturaleza: la idea
          de que la ciencia, la tecnología y la naturaleza no están separadas.
        </p>
        <div className="flex flex-wrap gap-2 mt-5">
          {PILLS.map((p) => (
            <span
              key={p.label}
              className={`text-[12px] px-3 py-1.5 rounded-full border ${p.color}`}
            >
              {p.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
