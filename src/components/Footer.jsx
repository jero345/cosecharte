import { IMG } from '../assets.js'

const LINKS = [
  { href: 'https://melena.Cosecharte.com', label: 'Melena de León' },
  {
    href: 'https://www.instagram.com/Cosecharte.artesano?igsh=eG9mbWN3dzR1OGR6',
    label: 'Instagram',
  },
  {
    href: 'https://youtube.com/@Cosecharte.artesano?si=sKmQ73TyEJGHOUOm',
    label: 'YouTube',
  },
  { href: 'https://wa.me/573207924663', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-4 sm:px-6 text-center">
      <img
        src={IMG.logo}
        alt="Cosecharte"
        className="breath-logo h-14 mx-auto mb-4 block"
        style={{ animationDelay: '0.5s' }}
      />
      <div className="flex gap-5 justify-center flex-wrap mb-4">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] text-crema/50 hover:text-magenta transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
      <p className="text-[12px] text-crema/25">
        © Cosecharte · Laboratorio de Experiencias · Colombia · @Cosecharte.artesano
      </p>
    </footer>
  )
}
