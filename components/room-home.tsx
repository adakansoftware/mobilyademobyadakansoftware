'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { products, rooms } from '@/data/products'
import { site } from '@/content/site'

export function RoomHome() {
  const [activePin, setActivePin] = useState<string | null>(null)
  return (
    <main className="home-page">
      <header className="home-intro"><p className="eyebrow">Adakan Mobilya · {site.city}</p><h1>{site.intro}</h1><p>{site.description}</p><Link className="text-link" href="/katalog">Tüm koleksiyonu gör <span>↗</span></Link></header>
      {rooms.map((room, index) => {
        const pins = products.filter((product) => product.room === room.name && product.position).slice(0, 3)
        return <section className={`room-scene room-${room.wall}`} id={room.id} key={room.id} aria-labelledby={`${room.id}-title`}>
          <Image className="room-image" src={room.image} alt={`${room.name} içinde Adakan Mobilya ürünleri`} fill sizes="(max-width: 700px) 100vw, 86vw" priority={index === 0} />
          <div className="scene-copy"><span className="scene-index font-mono">0{index + 1} / 03</span><h2 id={`${room.id}-title`}>{room.name}</h2><p>{room.note}</p></div>
          {pins.map((product) => <div className="product-pin" style={{ left: `${product.position!.x}%`, top: `${product.position!.y}%` }} key={product.slug}>
            <button className={`pin-button ${activePin === product.slug ? 'selected' : ''}`} aria-label={`${product.name} ürününü göster`} aria-expanded={activePin === product.slug} onClick={() => setActivePin(activePin === product.slug ? null : product.slug)}><span /></button>
            {activePin === product.slug && <Link href={`/urun/${product.slug}`} className="pin-label">{product.name}<span>Ürünü incele ↗</span></Link>}
          </div>)}
          <Link href="/katalog" className="scene-more">Bu odayı keşfet <span>↗</span></Link>
        </section>
      })}
    </main>
  )
}
