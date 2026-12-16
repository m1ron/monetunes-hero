// Monetunes wordmark linking to the top of the page
import logo from '../../assets/logo-header.webp'

export function Logo() {
  return (
    <a href="#top" className="shrink-0 flex items-center">
      <img src={logo} alt="Monetunes" width={150} height={28} className="w-auto h-7" />
    </a>
  )
}
