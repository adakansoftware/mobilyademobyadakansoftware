'use client'

import Link from 'next/link'
import { products } from '@/data/products'
import { site } from '@/content/site'
import { useSelections } from '@/components/use-selections'
import { normalizeQuantity, quoteKey, quoteMessage } from '@/lib/selections'

export function QuoteList() {
  const { quotes, updateQuote, removeQuote, clearQuotes, temporary } = useSelections()
  return <section className="quote-list" id="teklif-listesi" aria-labelledby="quote-title">
    <div className="catalog-room-heading"><h2 id="quote-title">Teklif listen</h2><span>{quotes.length} seçim</span></div>
    {quotes.length === 0 ? <p className="selection-note">Teklif listen henüz boş.</p> : <>
      <p className="selection-note">Renk ve adetleri belirle; fiyat ve teslimat bilgisini birlikte konuşalım.</p>
      <ul className="quote-items">{quotes.map(line => {
        const product = products.find(product => product.slug === line.slug)!
        const key = quoteKey(line)
        return <li className="quote-item" key={key}>
          <Link href={`/urun/${product.slug}`} className="quote-product-name">{product.name}</Link>
          <label>Malzeme ve renk<select aria-label={`${product.name} rengi`} value={line.finish} onChange={event => updateQuote(key, { finish: event.target.value })}>{product.finish.map(option => <option key={option.name}>{option.name}</option>)}</select></label>
          <label>Adet<input aria-label={`${product.name} adedi`} type="number" min="1" max="99" step="1" defaultValue={line.quantity} key={`${key}:${line.quantity}`} onBlur={event => { const quantity = normalizeQuantity(Number(event.currentTarget.value)); event.currentTarget.value = String(quantity); updateQuote(key, { quantity }) }} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} /></label>
          <button type="button" className="quiet-button" aria-label={`${product.name} listeden çıkar`} onClick={() => removeQuote(key)}>Çıkar</button>
        </li>
      })}</ul>
      <div className="quote-actions"><button className="quiet-button" type="button" onClick={clearQuotes}>Listeyi temizle</button><a className="contact-button" href={`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(quoteMessage(quotes))}`} target="_blank" rel="noopener noreferrer">Listeyi WhatsApp ile gönder</a></div>
    </>}
    <p className="selection-note">{temporary ? 'Tarayıcı kayıt izni vermedi; seçimlerin yalnızca bu oturumda kalacak.' : 'Favorilerin ve teklif listen bu tarayıcıda saklanır. Liste oluşturmak sipariş vermez.'}</p>
  </section>
}
