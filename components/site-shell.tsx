'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site } from '@/content/site'

const links = [
  { href: '/', label: 'Odalar' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/hakkimizda', label: 'Hikâyemiz' },
  { href: '/iletisim', label: 'İletişim' },
]

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <>
      <aside className="side-rail" aria-label="Ana gezinme">
        <Link className="rail-brand" href="/" aria-label="Adakan Mobilya ana sayfa">ADAKAN</Link>
        <nav className="rail-links">
          {links.map((item) => <Link key={item.href} className={pathname === item.href ? 'active' : ''} href={item.href}>{item.label}</Link>)}
        </nav>
        <span className="rail-city">{site.city}</span>
      </aside>
      <div className="mobile-top"><Link href="/">Adakan<span>.</span></Link><Link href="/katalog">Katalog</Link></div>
      <div className="site-content">{children}<footer className="footer"><span>Adakan Mobilya · {site.city}</span><div className="footer-design-credit">Designed by{' '}<a href="https://www.adakansoftware.com" target="_blank" rel="noopener noreferrer">Adakan Software</a></div></footer></div>
      <nav className="mobile-nav" aria-label="Alt gezinme">{links.map((item) => <Link key={item.href} className={pathname === item.href ? 'active' : ''} href={item.href}>{item.label}</Link>)}</nav>
    </>
  )
}
