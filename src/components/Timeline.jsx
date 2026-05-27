import { useStaggerReveal } from '../hooks/useReveal.js'

const ITEMS = [
  {
    time: '10am',
    act: 'Acto I',
    name: 'Llegada y apertura',
    desc:
      'Un espacio para desacelerar, salir del ruido externo y comenzar a habitar el cuerpo desde una presencia más consciente y receptiva.',
  },
  {
    time: '10:30',
    act: 'Acto II',
    name: 'El mapa del territorio interior',
    desc:
      'Un mapa conceptual sobre la respiración y las dimensiones de la conciencia, diseñado para entrar en la experiencia con mayor apertura, comprensión y profundidad.',
  },
  {
    time: '11:15',
    act: 'Acto III',
    name: 'El viaje',
    desc:
      'El momento de soltar el control mental y permitir que la respiración abra espacio para nuevas sensaciones, emociones y estados internos de profundidad.',
  },
  {
    time: '1:00pm',
    act: 'Acto IV',
    name: 'El regreso',
    desc:
      'Un aterrizaje suave y acompañado para integrar la experiencia desde la calma, el cuerpo y la presencia.',
  },
  {
    time: '2:00pm',
    act: 'Acto V',
    name: 'El círculo',
    desc:
      'Un espacio íntimo de conexión humana e integración compartida para darle sentido, voz y presencia a lo vivido.',
  },
]

export default function Timeline() {
  const ref = useStaggerReveal('.timeline-item', 120)
  return (
    <section id="timeline" className="max-w-[900px] mx-auto py-20 px-4 sm:px-6">
      <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">La Experiencia</p>
      <h2
        className="font-display text-crema leading-tight"
        style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
      >
        Cinco horas.
        <br />
        <em className="italic text-verde-claro">Un viaje hacia adentro.</em>
      </h2>
      <div ref={ref} className="timeline-list">
        {ITEMS.map((it) => (
          <div key={it.time} className="timeline-item flex gap-5 sm:gap-7 items-start pb-9">
            <div className="w-14 h-14 flex-shrink-0 rounded-full bg-magenta/10 border border-magenta flex items-center justify-center font-display text-[13px] text-magenta">
              {it.time}
            </div>
            <div>
              <div className="text-[11px] tracking-[0.12em] uppercase text-verde-claro mb-1">
                {it.act}
              </div>
              <div className="font-display text-[20px] sm:text-[22px] text-crema mb-1.5">
                {it.name}
              </div>
              <p className="text-[14px] leading-relaxed text-crema/65">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
