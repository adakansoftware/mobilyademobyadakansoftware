import { notFound } from 'next/navigation'
import { products } from '@/data/products'
import { ProductDetail } from '@/components/product-detail'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() { return products.map((product) => ({ slug: product.slug })) }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const product = products.find((item) => item.slug === slug)
  return { title: product ? `${product.name} | Adakan Mobilya` : 'Ürün | Adakan Mobilya', description: product ? `${product.name} ölçüleri ve malzeme seçenekleri.` : 'Adakan Mobilya ürün detayları.' }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = products.find((item) => item.slug === slug)
  if (!product) notFound()
  return <ProductDetail product={product} />
}
