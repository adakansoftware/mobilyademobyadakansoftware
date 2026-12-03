import { Catalog } from '@/components/catalog'

export const metadata = { title: 'Katalog', description: 'Adakan Mobilya ürünlerini odalara göre keşfedin.' }

export default function CatalogPage() {
  return <main className="inner-page catalog-page"><header className="page-heading"><p className="eyebrow">Adakan Mobilya · Koleksiyon</p><h1>Her odanın<br />kendi hikâyesi.</h1><p>Parçalarımızı, yaşadıkları odalara göre bir araya getirdik. Yaşam alanına uygun parçaları keşfet, ölçüleri ve malzeme seçeneklerini incele.</p></header>
    <Catalog />
  </main>
}
