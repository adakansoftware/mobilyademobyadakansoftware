import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk, Young_Serif } from 'next/font/google'
import { SiteShell } from '@/components/site-shell'
import './globals.css'

const hanken = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font-body', display: 'swap' })
const young = Young_Serif({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'Adakan Mobilya', template: '%s | Adakan Mobilya' },
  description: 'Evin ritmine eşlik eden mobilyalar. Adakan Mobilya koleksiyonunu odaların içinde keşfedin.',
  generator: 'v0.app',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = { themeColor: '#eee8dd', colorScheme: 'light', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr" className="bg-background" data-scroll-behavior="smooth"><body className={`${hanken.variable} ${young.variable} font-sans`}><SiteShell>{children}</SiteShell>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
