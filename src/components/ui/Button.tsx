// Button with the live site's variants; renders an <a> when given href, a <button> otherwise
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

const VARIANTS = {
  primary: 'text-white bg-brand hover:bg-brand-press active:bg-brand-press',
  outline: 'border border-fg/22 text-fg bg-transparent hover:border-fg/32 hover:bg-surface-3',
  ghost: 'text-fg-muted font-normal hover:text-fg-secondary hover:bg-fg/6',
} as const

const SIZES = {
  sm: 'h-9 px-3.5 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-sm',
} as const

type Common = {
  variant?: keyof typeof VARIANTS
  size?: keyof typeof SIZES
}

type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type LinkProps = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export function Button(props: ButtonProps | LinkProps) {
  const { variant = 'primary', size = 'sm', className, ...rest } = props
  const classes = cn(
    'rounded-sm font-semibold whitespace-nowrap inline-flex items-center justify-center select-none disabled:pointer-events-none disabled:opacity-50',
    SIZES[size],
    VARIANTS[variant],
    className,
  )

  if (rest.href !== undefined) {
    return <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} />
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return <button type={type} className={classes} {...buttonRest} />
}
