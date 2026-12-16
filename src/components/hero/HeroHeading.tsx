// The h1, revealed word by word; "owed" carries the brand colour as on the live site
// Leading .98 only on phones: on the live site Tailwind v3 text-6xl/7xl reset it to 1 from md
import { m, type Variants } from 'framer-motion'
import { Fragment, type ReactNode } from 'react'
import { EASE_OUT_QUINT } from '../../lib/motion'

const STAGGER = 0.07 // s between words

const word: Variants = {
  hidden: { opacity: 0, y: '0.35em' },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT_QUINT, delay: 0.05 + index * STAGGER },
  }),
}

const WORDS: ReactNode[] = [
  'Find',
  'royalties',
  'you’re',
  <>
    <span className="text-brand">owed</span>.
  </>,
]

export function HeroHeading() {
  return (
    <h1
      id="hero-title"
      className="max-w-2xl text-fg text-5xl/[0.98] font-extrabold tracking-tight text-balance md:text-6xl/none lg:text-7xl/none"
    >
      {WORDS.map((content, index) => (
        // Real spaces between the inline-blocks keep the normal line breaking
        <Fragment key={index}>
          {index > 0 && ' '}
          <m.span variants={word} initial="hidden" animate="visible" custom={index} className="inline-block">
            {content}
          </m.span>
        </Fragment>
      ))}
    </h1>
  )
}
