// Home hero: headline, artist search, the society hub diagram and the society logo strip
import { m } from 'framer-motion'
import { EASE_OUT_CUBIC, EASE_OUT_QUINT, fadeUp } from '../../lib/motion'
import { Button } from '../ui/Button'
import { HeroHeading } from './HeroHeading'
import { SearchForm } from './SearchForm'
import { SocietyHub } from './SocietyHub'
import { SocietyMarquee } from './SocietyMarquee'

type HeroProps = { onBookDemo: () => void }

export function Hero({ onBookDemo }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      {/* Background: a soft brand glow behind the diagram (below the text on portrait tablets) that fades in first */}
      <m.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT_CUBIC }}
        className="bg-[radial-gradient(90%_40%_at_50%_15%,--alpha(var(--color-brand)/7%),transparent_70%)] absolute inset-0 -z-10 pointer-events-none md:bg-[radial-gradient(70%_35%_at_50%_68%,--alpha(var(--color-brand)/9%),transparent_70%)] lg:bg-[radial-gradient(55%_45%_at_78%_38%,--alpha(var(--color-brand)/9%),transparent_70%)]"
      />

      <div className="min-h-[calc(100dvh-80px)] md:min-h-[calc(100dvh-96px)] flex flex-col">
        <div className="w-full max-w-7xl px-6 mx-auto flex flex-col flex-1">
          <div className="pt-20 pb-10 md:pt-32 lg:pt-36 flex flex-col flex-1 justify-center">
            <div className="grid gap-10 md:gap-14 lg:grid-cols-2 lg:gap-10 xl:gap-16">
              <div>
                <HeroHeading />

                <m.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.35}
                  className="max-w-[48ch] mt-6 text-fg-secondary text-base/relaxed md:mt-7 md:text-lg/7"
                >
                  Monetunes scans 200+ collection societies to find black box royalties that belong to
                  you. Keep 100% ownership.
                </m.p>

                <m.div variants={fadeUp} initial="hidden" animate="visible" custom={0.5} className="max-w-xl mt-8">
                  <SearchForm />
                  <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-x-3">
                    <span className="text-fg-secondary text-sm">Label, publisher or manager?</span>
                    <Button variant="outline" className="px-3 sm:px-3.5" onClick={onBookDemo}>
                      Book a demo
                    </Button>
                  </div>
                </m.div>
              </div>

              <m.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: EASE_OUT_QUINT, delay: 0.25 }}
                className="w-full hidden md:block md:max-w-lg md:mx-auto lg:max-w-none lg:self-center xl:pt-2 xl:self-start"
              >
                <SocietyHub />
              </m.div>
            </div>
          </div>

          <m.div variants={fadeUp} initial="hidden" animate="visible" custom={0.7}>
            <SocietyMarquee />
          </m.div>
        </div>
      </div>
    </section>
  )
}
