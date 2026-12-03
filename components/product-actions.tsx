'use client'

import Link from 'next/link'
import type { Product } from '@/data/products'
import { useSelections } from '@/components/use-selections'

export function ProductActions({ product, finish = product.finish[0].name, showListLink = false }: { product: Product; finish?: string; showListLink?: boolean }) {
  const { favorites, quotes, toggleFavorite, addQuote } = useSelections()
  const favorite = favorites.includes(product.slug)
  const selected = quotes.some(line => line.slug === product.slug && line.finish === finish)
  return <div className="product-actions">
    <button type="button" aria-pressed={favorite} aria-label={`${product.name} ${favorite ? 'favorilerden çıkar' : 'favorilere ekle'}`} onClick={() => toggleFavorite(product.slug)}>{favorite ? 'Favorilerde' : 'Favorilere ekle'}</button>
    <button type="button" aria-label={`${product.name} teklif listesine ekle`} disabled={selected} onClick={() => addQuote({ slug: product.slug, finish, quantity: 1 })}>{selected ? 'Teklif listesinde' : 'Teklif listesine ekle'}</button>
    {showListLink && quotes.length > 0 && <Link href="/katalog#teklif-listesi">Teklif listesine git ({quotes.length})</Link>}
    <span className="sr-only" role="status">{selected ? `${product.name}, ${finish} seçeneği teklif listesinde.` : ''}</span>
  </div>
}
