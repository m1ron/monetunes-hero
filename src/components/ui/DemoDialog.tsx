// "Book a demo" modal on the native <dialog>. The live site embeds its scheduler here;
// this build links out to it instead (copy pending client review).
import { useEffect, useRef } from 'react'
import { SITE_URL } from '../../data/navigation'
import { Button } from './Button'

type DemoDialogProps = { open: boolean; onClose: () => void }

export function DemoDialog({ open, onClose }: DemoDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const bar = 'w-4 h-0.5 rounded-full bg-current absolute inset-0 m-auto'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-labelledby="demo-title"
      className="demo-dialog w-[calc(100%-3rem)] max-w-md p-8 border border-fg/10 rounded-md m-auto text-fg bg-surface-2 backdrop:bg-black/70"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="size-9 rounded-sm text-fg-secondary absolute top-3 right-3 hover:text-fg hover:bg-fg/6"
      >
        <span aria-hidden="true" className={`${bar} rotate-45`} />
        <span aria-hidden="true" className={`${bar} -rotate-45`} />
      </button>
      <h2 id="demo-title" className="text-2xl font-bold tracking-tight">
        Book a demo
      </h2>
      <p className="mt-3 text-fg-secondary text-base/relaxed">
        Label, publisher or manager? Pick a time with the Monetunes team and see what your catalogue is owed
        across 200+ societies.
      </p>
      <Button href={SITE_URL} target="_blank" rel="noopener" size="md" className="w-full mt-6">
        Book a call on monetunes.com
      </Button>
    </dialog>
  )
}
