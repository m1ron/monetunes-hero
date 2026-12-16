// Fixed site header: logo, desktop navigation and actions, mobile menu toggle
import { useCallback, useEffect, useState } from 'react'
import { BLOG_LINK, CALCULATOR_LINK, NAV_LINKS, SIGN_IN_URL, SIGN_UP_URL } from '../../data/navigation'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Logo } from './Logo'
import { MenuToggle, MobileMenu, MOBILE_MENU_ID } from './MobileMenu'
import { UseCasesMenu } from './UseCasesMenu'

const navLinkClass = 'px-3 py-2 text-fg-secondary text-sm font-medium whitespace-nowrap hover:text-fg'

type HeaderProps = { onBookDemo: () => void }

export function Header({ onBookDemo }: HeaderProps) {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)

  // Desktop layout from xl (1280px): at lg the full header needs ~1160px and overflows, as on the live site
  // Close the mobile menu if the viewport grows into the desktop layout
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 80rem)')
    const onChange = () => desktop.matches && setMenuOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const solid = scrolled || menuOpen

  return (
    <header
      className={cn(
        'w-full border-b border-transparent fixed top-0 z-50 transition-colors',
        solid && 'border-fg/8 bg-canvas/85 backdrop-blur-md',
        menuOpen && 'bg-canvas',
      )}
    >
      <div className="max-w-7xl h-16 px-6 mx-auto flex items-center gap-4 md:gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden xl:flex">
          <ul role="list" className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={navLinkClass}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <UseCasesMenu />
            </li>
            <li>
              <a href={BLOG_LINK.href} className={navLinkClass}>
                {BLOG_LINK.label}
              </a>
            </li>
            <li>
              <a
                href={CALCULATOR_LINK.href}
                className="px-2.5 py-1 border border-brand/18 rounded-sm ml-1 text-brand bg-brand/6 text-sm font-semibold whitespace-nowrap block hover:bg-brand/10"
              >
                {CALCULATOR_LINK.label}
              </a>
            </li>
          </ul>
        </nav>

        <div className="ml-auto shrink-0 flex items-center gap-2">
          <div className="hidden xl:flex items-center gap-3">
            <Button onClick={onBookDemo}>Book a demo</Button>
            <div className="pl-2.5 border-l border-fg/15 flex items-center">
              <Button href={SIGN_IN_URL} variant="ghost">
                Sign in
              </Button>
              <Button href={SIGN_UP_URL} variant="ghost">
                Sign up
              </Button>
            </div>
          </div>

          <Button href={SIGN_UP_URL} variant="outline" className="px-3 text-sm xl:hidden">
            Sign up
          </Button>
          <MenuToggle open={menuOpen} controls={MOBILE_MENU_ID} onToggle={() => setMenuOpen((v) => !v)} />
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} onBookDemo={onBookDemo} />
    </header>
  )
}
