'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Product } from '@/data/products'
import { site } from '@/content/site'
import { ProductActions } from '@/components/product-actions'

export function ProductDetail({ product }: { product: Product }) {
  const [finish, setFinish] = useState(product.finish[0])
  return <main className="inner-page product-page" style={{ '--finish-tone': finish.color } as React.CSSProperties}>
    <nav className="breadcrumbs" aria-label="Sayfa yolu"><Link href="/katalog">Katalog</Link><span>/</span><Link href={`/katalog#${product.room.toLocaleLowerCase('tr').replaceAll('ı', 'i').replaceAll(' ', '-')}`}>{product.room}</Link></nav>
    <div className="product-layout"><div className="product-visual"><Image src={product.image} alt={`${product.name}, ${product.room} içinde`} fill sizes="(max-width: 760px) 100vw, 55vw" priority /></div><section className="product-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="product-description">Bulunduğu odayla birlikte düşünülmüş, doğal dokularla tamamlanmış bir parça. Ölçüler ve malzeme seçeneklerini incele; evine uygun seçimi birlikte yapalım.</p>
      <div className="measure-block"><h2>Ölçüler <span>cm</span></h2><svg className="measure-drawing" viewBox="0 0 360 210" role="img" aria-label={`Genişlik ${product.dimensions.width}, derinlik ${product.dimensions.depth}, yükseklik ${product.dimensions.height} santimetre`}><path d="M80 55 205 30 283 68 157 96Z M80 55v83l77 42V96M157 96l126-28v81l-126 31M80 138l126-29M157 96v84M283 68l-77 41" className="furniture-line"/><path d="M80 159v15m0-8h126m0-7v15M294 68h14m-7 0v81m-7 0h14M69 48l-9-7m9 7-8 6m-18 82-9 6m9-6v-11" className="dimension-line"/><text x="105" y="190">Genişlik {product.dimensions.width} cm</text><text x="299" y="116" transform="rotate(90 299 116)">Yükseklik {product.dimensions.height} cm</text><text x="15" y="112" transform="rotate(-28 15 112)">Derinlik {product.dimensions.depth} cm</text></svg><div className="dimension-list"><span>Genişlik <b>{product.dimensions.width} cm</b></span><span>Derinlik <b>{product.dimensions.depth} cm</b></span><span>Yükseklik <b>{product.dimensions.height} cm</b></span></div></div>
      <div className="finish-block"><h2>Malzeme ve renk</h2><div className="swatches" role="group" aria-label="Malzeme ve renk seçenekleri">{product.finish.map((option) => <button key={option.name} className={`swatch ${finish.name === option.name ? 'chosen' : ''}`} onClick={() => setFinish(option)} aria-label={option.name} aria-pressed={finish.name === option.name}><span style={{ backgroundColor: option.color }} /><small>{option.name}</small></button>)}</div></div>
      <ProductActions product={product} finish={finish.name} showListLink />
      <a className="contact-button" href={`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(`${site.whatsappMessage} ${product.name} — Malzeme ve renk: ${finish.name}`)}`} target="_blank" rel="noreferrer">WhatsApp&apos;tan bilgi al <span>↗</span></a>
    </section></div>
  </main>
}
