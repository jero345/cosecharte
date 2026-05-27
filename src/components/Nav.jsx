import { IMG } from '../assets.js'

// Fixed nav that sits underneath the countdown bar via top: var(--cd-bar-height)
export default function Nav() {
  return (
    <nav
      className="fixed inset-x-0 z-[100] flex items-center justify-between px-4 sm:px-8 py-4 bg-black/75 backdrop-blur-md border-b border-magenta/15"
      style={{ top: 'var(--cd-bar-height, 80px)' }}
    >
      <div className="flex items-center gap-2.5">
        <img src={IMG.logo} alt="Cosecharte" className="h-8 sm:h-11 breath-logo" />
        <span className="font-display text-[15px] sm:text-[18px] font-bold text-crema tracking-tight whitespace-nowrap">
          Cosecharte
        </span>
      </div>
      <a
        href="#cta-final"
        className="bg-magenta text-black font-body text-[13px] font-medium tracking-wide px-5 py-2.5 rounded-full hover:bg-verde-neon transition-transform hover:scale-105"
      >
        Quiero aplicar
      </a>
    </nav>
  )
}
