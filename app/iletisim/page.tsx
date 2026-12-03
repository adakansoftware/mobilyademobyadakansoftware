import { site } from '@/content/site'

export const metadata = { title: 'İletişim | Adakan Mobilya', description: 'Adakan Mobilya ile iletişime geçin.' }

export default function ContactPage() {
  return <main className="inner-page contact-page"><p className="eyebrow">Adakan Mobilya · İletişim</p><h1>Birlikte düşünelim.</h1><p className="contact-intro">Bir ürünün ölçüsünü, malzemesini ya da evindeki yerini konuşmak için bize ulaşabilirsin.</p><div className="contact-columns"><section><h2>Telefon</h2><a href={`tel:+${site.phoneDigits}`}>{site.phoneDisplay}</a><h2>WhatsApp</h2><a href={`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(site.whatsappMessage)}`} target="_blank" rel="noreferrer">Mesaj gönder ↗</a><h2>E-posta</h2><a href={`mailto:${site.email}`}>{site.email}</a></section><section><h2>Adres</h2><p>{site.address}</p><a href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`} target="_blank" rel="noreferrer">Haritada aç ↗</a><h2>Ziyaret saatleri</h2><p>{site.hours}</p></section></div><a className="instagram-link" href={`https://instagram.com/${site.instagram.replace('@', '')}`} target="_blank" rel="noreferrer">Instagram <span>↗</span></a></main>
}
