// Header links, copied from monetunes.com (relative links point to the live site)
export const SITE_URL = 'https://www.monetunes.com'
export const APP_URL = 'https://app.monetunes.com'

export type NavLink = { label: string; href: string }

export const NAV_LINKS: NavLink[] = [
  { label: 'Pricing', href: `${SITE_URL}/pricing` },
  { label: 'Partners', href: `${SITE_URL}/partners` },
  { label: 'How it works', href: `${SITE_URL}/how-it-works` },
]

export const USE_CASES: NavLink[] = [
  { label: 'For Booking Agencies', href: `${SITE_URL}/for/booking-agencies` },
  { label: 'For Management Agencies', href: `${SITE_URL}/for/management-agencies` },
  { label: 'For Songwriters', href: `${SITE_URL}/for/songwriters` },
  { label: 'For Record Labels', href: `${SITE_URL}/for/record-labels` },
  { label: 'For Producers', href: `${SITE_URL}/for/producers` },
  { label: 'For Artists', href: `${SITE_URL}/for/artists` },
]

export const BLOG_LINK: NavLink = { label: 'Blog', href: `${SITE_URL}/blog` }
export const CALCULATOR_LINK: NavLink = {
  label: 'Free Royalty Calculator',
  href: `${SITE_URL}/free-royalty-calculator`,
}
export const SIGN_IN_URL = `${APP_URL}/login`
export const SIGN_UP_URL = `${APP_URL}/signup`
