'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { products, rooms } from '@/data/products'
import { site } from '@/content/site'
import { normalizeSearch } from '@/lib/selections'
import { useSelections } from '@/components/use-selections'
import { ProductActions } from '@/components/product-actions'
import { QuoteList } from '@/components/quote-list'

export function Catalog() {
  const [search, setSearch] = useState('')
  const [roomId, setRoomId] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const { favorites, quotes } = useSelections()
  const query = normalizeSearch(search.trim())
  const selectedRoom = rooms.find(room => room.id === roomId)
  const matches = products.filter(product =>
    (!selectedRoom || product.room === selectedRoom.name)
    && (!favoritesOnly || favorites.includes(product.slug))
    && normalizeSearch(`${product.name} ${product.category} ${product.room}`).includes(query))
  const filtered = Boolean(search || roomId || favoritesOnly)

  return <>
    <div className="catalog-tools" role="search" aria-label="Katalogda ara ve filtrele">
      <label className="catalog-search">Ürün ara<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Ürün adı veya kategori" /></label>
      <label>Oda filtresi<select value={roomId} onChange={event => setRoomId(event.target.value)}><option value="">Tüm odalar</option>{rooms.map(room => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <button type="button" className="filter-button" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly(!favoritesOnly)}>Favorilerim ({favorites.length})</button>
      <Link href="#teklif-listesi" className="filter-button">Teklif listesi ({quotes.length})</Link>
    </div>
    <div className="catalog-results"><p role="status">{matches.length} ürün</p>{filtered && <button type="button" className="quiet-button" onClick={() => { setSearch(''); setRoomId(''); setFavoritesOnly(false) }}>Filtreleri temizle</button>}</div>
    {matches.length === 0 && <p className="catalog-empty">{favoritesOnly && favorites.length === 0 ? 'Henüz favori ürünün yok.' : 'Aramana uygun ürün bulunamadı.'}</p>}
    {rooms.map(room => {
      const items = matches.filter(product => product.room === room.name)
      if (items.length === 0) return null
      return <section className="catalog-room" id={room.id} key={room.id}>
        <div className="catalog-room-heading"><h2>{room.name}</h2><span>{items.length} parça</span></div>
        {items.map(product => <article className="product-row" key={product.slug}>
          <Link href={`/urun/${product.slug}`} className="row-image"><Image src={product.image} alt={`${product.name}, ${product.room}`} fill sizes="(max-width: 760px) 37vw, 240px" /></Link>
          <div className="row-info"><p>{product.category}</p><h3><Link href={`/urun/${product.slug}`}>{product.name}</Link></h3><span>{product.dimensions.width} × {product.dimensions.depth} × {product.dimensions.height} cm</span><ProductActions product={product} /></div>
          <a className="whatsapp-link" href={`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(`${site.whatsappMessage} ${product.name}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan sor <span>↗</span></a>
        </article>)}
      </section>
    })}
    <QuoteList />
  </>
}
