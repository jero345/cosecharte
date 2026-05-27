import { useEffect, useRef } from 'react'
import { useCountdown } from '../hooks/useCountdown.js'

// Fixed top bar with a live two-phase countdown. Publishes its own height
// to --cd-bar-height so the nav can offset itself underneath.
export default function CountdownBar() {
  const barRef = useRef(null)
  const { phase, days, hours, minutes, seconds } = useCountdown()

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const update = () => {
      const h = bar.offsetHeight
      document.documentElement.style.setProperty('--cd-bar-height', `${h}px`)
    }
    update()
    window.addEventListener('resize', update)
    const t1 = setTimeout(update, 100)
    const t2 = setTimeout(update, 500)
    return () => {
      window.removeEventListener('resize', update)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [phase])

  if (phase === 0) {
    return (
      <div
        ref={barRef}
        id="countdown-bar"
        className="fixed top-0 inset-x-0 z-[101] bg-black/90 backdrop-blur-xl border-b border-magenta/25 text-center px-5 py-2"
      >
        <div className="font-display text-[15px] text-crema tracking-tight">
          Reserva por anticipado tu cupo para el próximo encuentro
        </div>
        <div className="font-body text-[11px] text-crema/50 mt-1 tracking-wider">
          Se te enviará un mensaje inmediatamente haya una próxima fecha establecida
        </div>
      </div>
    )
  }

  const labelTop =
    phase === 1
      ? 'El acceso prioritario para la comunidad de suscriptores, finaliza en:'
      : null
  const sublabel = phase === 2 ? 'Para nuestro encuentro' : null

  return (
    <div
      ref={barRef}
      id="countdown-bar"
      className="fixed top-0 inset-x-0 z-[101] bg-black/90 backdrop-blur-xl border-b border-magenta/25 text-center px-5 pt-2.5 pb-3"
    >
      {labelTop && (
        <div className="font-body text-[11px] tracking-[0.12em] uppercase text-crema/65 mb-1.5">
          {labelTop}
        </div>
      )}
      <div className="flex justify-center items-center gap-1.5">
        <Unit value={days} label="Días" />
        <Separator />
        <Unit value={hours} label="Horas" />
        <Separator />
        <Unit value={minutes} label="Minutos" />
        <Separator />
        <Unit value={seconds} label="Segundos" />
      </div>
      {sublabel && (
        <div className="font-body text-[10px] tracking-[0.1em] uppercase text-verde-claro mt-1.5 opacity-80">
          {sublabel}
        </div>
      )}
    </div>
  )
}

function Unit({ value, label }) {
  return (
    <div className="flex flex-col items-center min-w-[48px]">
      <div
        className="font-display font-bold text-magenta leading-none tracking-wide text-[22px] sm:text-[28px]"
        style={{ textShadow: '0 0 20px rgba(255,54,164,.6), 0 0 40px rgba(255,54,164,.3)' }}
      >
        {value}
      </div>
      <div className="font-body text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-crema/45 mt-0.5">
        {label}
      </div>
    </div>
  )
}

function Separator() {
  return (
    <div className="font-display text-[18px] sm:text-[24px] text-magenta/45 leading-none self-start mt-0.5 mb-3.5">
      :
    </div>
  )
}
