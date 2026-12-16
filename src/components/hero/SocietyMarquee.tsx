// "We reconcile across 200+ societies": an endless strip of society logos, paused on hover
import { SOCIETY_LOGOS } from '../../data/societies'

const COPIES = 4 // the track moves by one copy (-25%), so it must be wide enough for any screen

export function SocietyMarquee() {
  return (
    <div className="pt-7 pb-10 border-t border-fg/8 overflow-hidden md:pb-16">
      <p className="mb-4 text-fg-secondary text-[11px] font-medium tracking-[0.2em] uppercase">
        We reconcile across 200+ societies
      </p>
      <div className="relative">
        <div className="w-24 bg-linear-to-r from-canvas to-transparent absolute inset-y-0 left-0 z-10 pointer-events-none md:w-32" />
        <div className="w-24 bg-linear-to-l from-canvas to-transparent absolute inset-y-0 right-0 z-10 pointer-events-none md:w-32" />

        <div className="w-max flex animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {Array.from({ length: COPIES }, (_, copy) => (
            <ul key={copy} role="list" aria-hidden={copy > 0 || undefined} className="flex items-center">
              {SOCIETY_LOGOS.map((logo) => (
                <li
                  key={logo.name}
                  className="w-37 h-14 shrink-0 flex items-center justify-center md:w-44.5 md:h-20"
                >
                  <img
                    src={logo.src}
                    alt={copy === 0 ? `${logo.name} logo` : ''}
                    width={80}
                    height={80}
                    className="max-w-full max-h-full object-contain brightness-0 invert opacity-70 transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
