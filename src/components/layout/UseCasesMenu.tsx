// Desktop "Use Cases" disclosure: a button that opens a two-column panel of links
import { AnimatePresence, m } from 'framer-motion'
import { useCallback, useId, useRef, useState } from 'react'
import { USE_CASES } from '../../data/navigation'
import { useDismiss } from '../../hooks/useDismiss'
import { stateTransition } from '../../lib/motion'
import { Chevron } from '../ui/Chevron'

export function UseCasesMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const close = useCallback(() => setOpen(false), [])
  useDismiss(rootRef, open, close)

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="px-3 py-2 text-fg-secondary text-sm font-medium whitespace-nowrap flex items-center gap-1 hover:text-fg"
      >
        Use Cases
        <Chevron open={open} />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={panelId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={stateTransition}
            className="w-110 p-2 border border-fg/10 rounded-md mt-2 bg-surface-2 absolute top-full left-0 shadow-2xl shadow-black/40"
          >
            <ul role="list" className="grid grid-cols-2 gap-0.5">
              {USE_CASES.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="p-3 rounded-sm text-fg text-sm font-medium block hover:bg-fg/6"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
