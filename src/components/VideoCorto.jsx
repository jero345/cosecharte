const SRC =
  'https://www.youtube.com/embed/pgCcsoc7pLw?rel=0&modestbranding=1&controls=1&loop=1&playlist=pgCcsoc7pLw&playsinline=1&color=white'

export default function VideoCorto() {
  return (
    <section
      id="video-corto"
      className="relative overflow-hidden flex flex-col items-center py-20 px-4 sm:px-6"
    >
      {/* gradients background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(255,54,164,.08) 0%, transparent 60%), radial-gradient(ellipse 50% 60% at 80% 50%, rgba(101,196,97,.06) 0%, transparent 60%)',
        }}
      />
      <div className="relative z-10 text-center mb-9 max-w-[580px]">
        <p className="text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">El umbral</p>
        <h2
          className="font-display text-crema leading-tight"
          style={{ fontSize: 'clamp(28px, 5vw, 52px)' }}
        >
          Esto es lo que
          <br />
          <em className="italic text-verde-claro">se siente.</em>
        </h2>
        <p className="text-[15px] text-crema/60 mt-3 leading-relaxed">
          Lo que ocurre cuando bajas el ruido externo.
        </p>
      </div>
      <div className="relative z-10 w-full max-w-[360px]">
        <div className="vc-glow" />
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full text-[11px] font-bold tracking-[0.15em] uppercase text-black whitespace-nowrap"
          style={{
            background: 'linear-gradient(135deg, var(--color-magenta), #9c0959)',
            boxShadow: '0 0 20px rgba(255,54,164,.5)',
          }}
        >
          ✦ Respirando la Esencia
        </div>
        <div
          className="relative z-10 w-full overflow-hidden rounded-3xl border border-magenta/30"
          style={{
            aspectRatio: '9 / 16',
            boxShadow: '0 0 40px rgba(255,54,164,.2), 0 24px 60px rgba(0,0,0,.5)',
          }}
        >
          <iframe
            src={SRC}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            title="Video corto"
            className="w-full h-full border-0 rounded-3xl"
          />
        </div>
      </div>
    </section>
  )
}
