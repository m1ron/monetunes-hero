// Small down chevron that flips while its menu is open
import { cn } from '../../lib/cn'

export function Chevron({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('size-3.5 transition-transform', open && 'rotate-180', className)}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
