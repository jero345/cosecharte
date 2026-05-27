import { useEffect, useRef, useState } from 'react'

const WHATSAPP = '573207924663'

// 6-step viability questionnaire. Each step gates "Continuar" until the
// requirement is met. Final submit opens a prefilled WhatsApp message.
const Q0_OPTS = [
  'Sí, tengo práctica regular',
  'He explorado algunas veces, pero no de forma constante',
  'Es mi primera vez, soy completamente nuevo/a',
]
const Q2_OPTS = [
  'No, me encuentro en buen estado de salud general',
  'Tengo una condición que podría ser relevante (te la compartiré)',
  'Estoy embarazada',
  'Tengo historial de epilepsia o condición cardiovascular',
]
const Q3_OPTS = [
  'Estable, con curiosidad genuina de explorar',
  'En un proceso de cambio o transición importante',
  'Con algo de tensión o carga emocional acumulada',
  'Atravesando un momento de alta intensidad emocional',
]

export default function ModalFormulario({ open, onClose }) {
  const [screen, setScreen] = useState(0)
  const [success, setSuccess] = useState(false)
  const [data, setData] = useState({
    experiencia: '',
    motivacion: '',
    condicion: '',
    estado: '',
    expectativa: '',
    nombre: '',
    email: '',
    telefono: '',
  })
  const boxRef = useRef(null)

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Reset to first screen when reopened
  useEffect(() => {
    if (open) {
      setScreen(0)
      setSuccess(false)
      if (boxRef.current) boxRef.current.scrollTop = 0
    }
  }, [open])

  function next() {
    setScreen((s) => Math.min(s + 1, 5))
    if (boxRef.current) boxRef.current.scrollTop = 0
  }
  function back() {
    setScreen((s) => Math.max(s - 1, 0))
    if (boxRef.current) boxRef.current.scrollTop = 0
  }
  function set(field) {
    return (val) => setData((d) => ({ ...d, [field]: val }))
  }

  function submit() {
    let msg = '🌿 *Nueva aplicación — Respirando la Esencia*\n\n'
    msg += `*Nombre:* ${data.nombre}\n`
    msg += `*Email:* ${data.email}\n`
    msg += `*Teléfono:* ${data.telefono}\n\n`
    msg += `*Experiencia previa:* ${data.experiencia}\n\n`
    msg += `*Motivación:* ${data.motivacion}\n\n`
    msg += `*Estado emocional:* ${data.estado}\n\n`
    msg += `*Condición médica:* ${data.condicion}\n\n`
    msg += `*Expectativa:* ${data.expectativa}\n\n`
    msg += '*Evento:* Respirando la Esencia — 14 de Junio, Guarne Antioquia'

    setSuccess(true)
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div
      className={`modal-overlay ${open ? 'open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-box" ref={boxRef}>
        <button
          onClick={onClose}
          className="absolute top-4 right-5 bg-transparent border-none text-crema/40 text-2xl cursor-pointer hover:text-magenta transition-colors leading-none"
          aria-label="Cerrar"
        >
          ×
        </button>

        {!success ? (
          <>
            <div className="text-[10px] tracking-[0.2em] uppercase text-magenta mb-2">
              Proceso de selección · Cosecharte
            </div>
            <div className="font-display text-[26px] sm:text-[28px] text-crema leading-tight mb-2">
              ¿Estás listo para
              <br />
              <em className="italic text-verde-claro">esta experiencia?</em>
            </div>
            <p className="text-[13px] text-crema/55 leading-relaxed mb-7 border-b border-white/[0.06] pb-5">
              Respirando la Esencia no es una clase. Es un viaje interior guiado. Este
              cuestionario nos ayuda a entender tu momento actual, confirmar que la
              práctica es segura para ti, y preparar el acompañamiento adecuado. No hay
              respuestas incorrectas.
            </p>

            {/* Step dots */}
            <div className="flex gap-1.5 mb-7">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-[3px] rounded-sm transition-colors ${
                    i < screen
                      ? 'bg-verde-claro'
                      : i === screen
                        ? 'bg-magenta'
                        : 'bg-white/10'
                  }`}
                />
              ))}
            </div>

            {screen === 0 && (
              <Screen
                question="¿Has tenido alguna experiencia previa con prácticas de respiración, meditación o trabajo corporal?"
                hint="Ej. yoga, pranayama, breathwork, terapia corporal, meditación guiada, etc."
              >
                <Options
                  options={Q0_OPTS}
                  value={data.experiencia}
                  onChange={set('experiencia')}
                />
                <Nav onNext={next} disabledNext={!data.experiencia} />
              </Screen>
            )}

            {screen === 1 && (
              <Screen
                question="¿Qué te trae a esta experiencia en este momento de tu vida?"
                hint="Cuéntanos brevemente desde dónde llegas. No hay respuesta correcta."
              >
                <Textarea
                  placeholder="Ej. Estoy atravesando un período de mucho estrés y quiero reconectar con mi cuerpo..."
                  value={data.motivacion}
                  onChange={set('motivacion')}
                />
                <Nav onBack={back} onNext={next} disabledNext={data.motivacion.trim().length < 10} />
              </Screen>
            )}

            {screen === 2 && (
              <Screen
                question="¿Tienes alguna condición médica o de salud que debamos conocer?"
                hint="La respiración consciente intensa puede no ser recomendable en ciertos casos. Tu seguridad es nuestra prioridad."
              >
                <Options
                  options={Q2_OPTS}
                  value={data.condicion}
                  onChange={set('condicion')}
                />
                <Nav onBack={back} onNext={next} disabledNext={!data.condicion} />
              </Screen>
            )}

            {screen === 3 && (
              <Screen
                question="¿Cómo describirías tu estado emocional general en este momento?"
                hint="Esto nos ayuda a preparar el acompañamiento adecuado para tu proceso."
              >
                <Options options={Q3_OPTS} value={data.estado} onChange={set('estado')} />
                <Nav onBack={back} onNext={next} disabledNext={!data.estado} />
              </Screen>
            )}

            {screen === 4 && (
              <Screen
                question="¿Qué esperas llevarte de esta experiencia?"
                hint="No tiene que ser concreto. Puede ser una sensación, un estado, una intención."
              >
                <Textarea
                  placeholder="Ej. Quiero sentir que puedo bajar el ritmo, conectar con personas reales y recordar que hay algo más allá del día a día..."
                  value={data.expectativa}
                  onChange={set('expectativa')}
                />
                <Nav
                  onBack={back}
                  onNext={next}
                  disabledNext={data.expectativa.trim().length < 10}
                />
              </Screen>
            )}

            {screen === 5 && (
              <Screen
                question="Por último, ¿cómo podemos encontrarte?"
                hint="Un creador de Cosecharte te contactará personalmente en máximo 3 días hábiles si tu perfil es compatible con esta experiencia."
              >
                <Input
                  placeholder="Tu nombre completo"
                  value={data.nombre}
                  onChange={set('nombre')}
                />
                <Input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={data.email}
                  onChange={set('email')}
                />
                <Input
                  type="tel"
                  placeholder="WhatsApp (con indicativo, ej. +57 300...)"
                  value={data.telefono}
                  onChange={set('telefono')}
                />
                <Nav
                  onBack={back}
                  onNext={submit}
                  nextLabel="Enviar aplicación →"
                  disabledNext={
                    data.nombre.trim().length < 3 ||
                    !data.email.includes('@') ||
                    data.telefono.trim().length < 7
                  }
                />
              </Screen>
            )}
          </>
        ) : (
          <SuccessScreen />
        )}
      </div>
    </div>
  )
}

function Screen({ question, hint, children }) {
  return (
    <div>
      <div className="font-display text-[17px] text-crema mb-1.5 leading-snug">{question}</div>
      <div className="text-[12px] text-crema/40 mb-4 leading-snug">{hint}</div>
      {children}
    </div>
  )
}

function Options({ options, value, onChange }) {
  return (
    <div className="flex flex-col gap-2 mb-6">
      {options.map((o) => {
        const selected = value === o
        return (
          <div
            key={o}
            onClick={() => onChange(o)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all text-[14px] ${
              selected
                ? 'border-magenta bg-magenta/10 text-crema'
                : 'border-white/[0.08] bg-white/[0.02] text-crema/75 hover:border-magenta/35 hover:bg-magenta/[0.05] hover:text-crema'
            }`}
          >
            <div
              className={`w-[18px] h-[18px] rounded-full border-[1.5px] flex-shrink-0 flex items-center justify-center transition-all ${
                selected ? 'border-magenta bg-magenta' : 'border-white/20'
              }`}
            >
              {selected && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
            </div>
            <span>{o}</span>
          </div>
        )
      })}
    </div>
  )
}

function Textarea({ placeholder, value, onChange }) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-crema font-body text-[14px] leading-relaxed resize-y min-h-[100px] mb-6 outline-none focus:border-magenta/40 placeholder:text-crema/25"
    />
  )
}

function Input({ type = 'text', placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-crema font-body text-[14px] mb-3 outline-none focus:border-magenta/40 placeholder:text-crema/25"
    />
  )
}

function Nav({ onBack, onNext, disabledNext, nextLabel = 'Continuar →' }) {
  return (
    <div className="flex gap-2.5 justify-between mt-2">
      {onBack ? (
        <button
          onClick={onBack}
          className="bg-transparent border border-white/10 text-crema/50 px-6 py-3 rounded-full cursor-pointer text-[14px] font-body hover:border-white/25 hover:text-crema transition-colors"
        >
          ← Atrás
        </button>
      ) : (
        <span />
      )}
      <button
        onClick={onNext}
        disabled={disabledNext}
        className="bg-magenta text-black px-8 py-3 rounded-full cursor-pointer text-[14px] font-medium font-body flex-1 transition-transform disabled:opacity-35 disabled:cursor-not-allowed hover:not-disabled:-translate-y-px"
        style={!disabledNext ? { boxShadow: '0 0 24px rgba(255,54,164,.35)' } : undefined}
      >
        {nextLabel}
      </button>
    </div>
  )
}

function SuccessScreen() {
  return (
    <div className="text-center py-5">
      <div
        className="w-16 h-16 rounded-full bg-verde-claro/10 border border-verde-claro flex items-center justify-center text-[28px] mx-auto mb-5"
        style={{ color: 'var(--color-verde-claro)' }}
      >
        ✦
      </div>
      <div className="font-display text-[26px] text-crema mb-2">
        Aplicación
        <br />
        <em className="italic text-verde-claro">recibida.</em>
      </div>
      <p className="text-[14px] leading-relaxed text-crema/65 max-w-[420px] mx-auto mb-6">
        Gracias por tomarte el tiempo de compartir tu momento. Hemos recibido tu aplicación
        y la revisaremos con cuidado.
      </p>
      <div className="bg-verde-claro/5 border border-verde-claro/20 rounded-xl px-5 py-4 text-[13px] text-crema/60 leading-relaxed max-w-[380px] mx-auto">
        Un creador de Cosecharte te contactará{' '}
        <strong className="text-verde-claro">personalmente</strong> en máximo{' '}
        <strong className="text-crema">3 días hábiles</strong> si tu perfil es compatible
        con esta experiencia.
        <br />
        <br />
        Mientras tanto, puedes explorar el ecosistema en{' '}
        <a
          href="https://www.instagram.com/Cosecharte.artesano"
          target="_blank"
          rel="noreferrer"
          className="text-magenta no-underline"
        >
          @Cosecharte.artesano
        </a>
      </div>
    </div>
  )
}
