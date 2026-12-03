import Image from 'next/image'
import Link from 'next/link'
import { products, rooms } from '@/data/products'
import { site } from '@/content/site'

export const metadata = { title: 'Katalog | Adakan Mobilya', description: 'Adakan Mobilya ürünlerini odalara göre keşfedin.' }

export default function CatalogPage() {
  return <main className="inner-page catalog-page"><header className="page-heading"><p className="eyebrow">Adakan Mobilya · Koleksiyon</p><h1>Her odanın<br />kendi hikâyesi.</h1><p>Parçalarımızı, yaşadıkları odalara göre bir araya getirdik. Yaşam alanına uygun parçaları keşfet, ölçüleri ve malzeme seçeneklerini incele.</p></header>
    {rooms.map((room) => <section className="catalog-room" id={room.id} key={room.id}><div className="catalog-room-heading"><h2>{room.name}</h2><span>{products.filter((item) => item.room === room.name).length} parça</span></div>
      {products.filter((item) => item.room === room.name).map((product) => <article className="product-row" key={product.slug}><Link href={`/urun/${product.slug}`} className="row-image"><Image src={product.image} alt={`${product.name}, ${product.room}`} fill sizes="(max-width: 700px) 38vw, 240px" /></Link><div className="row-info"><p>{product.category}</p><h3><Link href={`/urun/${product.slug}`}>{product.name}</Link></h3><span>{product.dimensions.width} × {product.dimensions.depth} × {product.dimensions.height} cm</span></div><a className="whatsapp-link" href={`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(`${site.whatsappMessage} ${product.name}`)}`} target="_blank" rel="noreferrer">WhatsApp&apos;tan sor <span>↗</span></a></article>)}
    </section>)}
  </main>
}
