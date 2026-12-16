// Shared Framer Motion presets: hero entrance and menu open / close
import type { Transition, Variants } from 'framer-motion'

export const EASE_OUT_QUINT: Transition['ease'] = [0.22, 1, 0.36, 1] // entrances
export const EASE_OUT_CUBIC: Transition['ease'] = [0.33, 1, 0.68, 1] // state changes, same as --ease-out-cubic
export const STATE_DURATION = 0.3 // s, same as --default-transition-duration

/** Open / close of menus and panels */
export const stateTransition: Transition = { duration: STATE_DURATION, ease: EASE_OUT_CUBIC }

/** Fade and rise; `custom` is the delay in seconds */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_QUINT, delay },
  }),
}
