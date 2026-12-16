// Mobile navigation (below xl): a full-screen panel under the header whose items cascade in, and its toggle
import { AnimatePresence, m, type Variants } from 'framer-motion'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  BLOG_LINK,
  CALCULATOR_LINK,
  NAV_LINKS,
  SIGN_IN_URL,
  SIGN_UP_URL,
  USE_CASES,
} from '../../data/navigation'
import { cn } from '../../lib/cn'
import { EASE_OUT_QUINT, stateTransition } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Chevron } from '../ui/Chevron'

export const MOBILE_MENU_ID = 'mobile-menu'
const ITEM_STAGGER = 0.04 // s between items

// Opening: the panel fades in and its items cascade down one by one.
// Closing ("exit", which the items don't define): the panel fades out as one piece.
const panel: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { ...stateTransition, delayChildren: 0.06, staggerChildren: ITEM_STAGGER } },
  exit: { opacity: 0, transition: stateTransition },
}

const item: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_QUINT } },
}

// From md (portrait iPad) items hug their text instead of spanning the full width
const linkClass = 'px-4 py-3 rounded-md text-fg-secondary text-sm font-medium block hover:text-fg md:inline-block'

type ToggleProps = { open: boolean; controls: string; onToggle: () => void }

export function MenuToggle({ open, controls, onToggle }: ToggleProps) {
  // Two bars that turn into a cross
  const bar = 'w-5 h-0.5 rounded-full bg-current absolute inset-0 m-auto transition-transform'
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Close menu' : 'Open menu'}
      onClick={onToggle}
      className="size-9 -mr-1.5 text-fg-secondary relative hover:text-fg xl:hidden"
    >
      <span aria-hidden="true" className={cn(bar, open ? 'rotate-45' : '-translate-y-1')} />
      <span aria-hidden="true" className={cn(bar, open ? '-rotate-45' : 'translate-y-1')} />
    </button>
  )
}

type MenuProps = { open: boolean; onClose: () => void; onBookDemo: () => void }

export function MobileMenu({ open, onClose, onBookDemo }: MenuProps) {
  const [useCasesOpen, setUseCasesOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    document.body.classList.add('has-open-menu')
    document.documentElement.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('has-open-menu')
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  // Rendered into <body>: the header's backdrop-filter would make it the containing block of a fixed child.
  // The panel runs past the bottom so iOS Safari's floating toolbar never uncovers the page under it.
  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          id={MOBILE_MENU_ID}
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="bg-canvas fixed inset-x-0 top-16 -bottom-[50vh] z-40 xl:hidden"
        >
          {/* Scrolls when the submenu makes it taller than the screen, without a visible scrollbar */}
          <div className="h-[calc(100svh-4rem)] pb-6 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <nav aria-label="Mobile" className="px-4 pt-4">
              <ul role="list" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <m.li key={link.href} variants={item}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </m.li>
                ))}
                <m.li variants={item}>
                  <button
                    type="button"
                    aria-expanded={useCasesOpen}
                    aria-controls="mobile-use-cases"
                    onClick={() => setUseCasesOpen((v) => !v)}
                    className={cn(linkClass, 'w-full flex items-center justify-between gap-2 md:w-auto md:inline-flex')}
                  >
                    Use Cases
                    <Chevron open={useCasesOpen} className="size-4" />
                  </button>
                  {/* Slides open and shut: the grid row goes 0fr ↔ 1fr; inert keeps the folded links out of the tab order */}
                  <div
                    id="mobile-use-cases"
                    inert={!useCasesOpen}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] motion-reduce:transition-opacity',
                      useCasesOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <ul
                      role="list"
                      className={cn(
                        'min-h-0 pl-4 overflow-hidden transition-transform motion-reduce:transition-none',
                        !useCasesOpen && '-translate-y-2',
                      )}
                    >
                      {USE_CASES.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} className={linkClass}>
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </m.li>
                <m.li variants={item}>
                  <a href={BLOG_LINK.href} className={linkClass}>
                    {BLOG_LINK.label}
                  </a>
                </m.li>
                <m.li variants={item}>
                  <a
                    href={CALCULATOR_LINK.href}
                    className="px-4 py-3 border border-brand/18 rounded-sm mt-2 text-brand bg-brand/6 text-sm font-semibold block hover:bg-brand/10 md:inline-block"
                  >
                    {CALCULATOR_LINK.label}
                  </a>
                </m.li>
              </ul>
            </nav>

            {/* From md the three actions share one row in equal columns */}
            <div className="px-4 pt-4 border-t border-fg/8 mt-4 flex flex-col gap-2 md:grid md:grid-cols-3">
              <m.div variants={item}>
                <Button
                  size="md"
                  className="w-full"
                  onClick={() => {
                    onClose()
                    onBookDemo()
                  }}
                >
                  Book a demo
                </Button>
              </m.div>
              <m.div variants={item} className="grid grid-cols-2 gap-2 md:col-span-2">
                <Button href={SIGN_IN_URL} variant="outline" size="md">
                  Sign in
                </Button>
                <Button href={SIGN_UP_URL} variant="outline" size="md">
                  Sign up
                </Button>
              </m.div>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
