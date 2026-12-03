import { site } from '@/content/site'

export const metadata = { title: 'Hakkımızda | Adakan Mobilya', description: 'Adakan Mobilya’nın tasarıma ve yaşanan mekânlara yaklaşımı.' }

export default function AboutPage() {
  return <main className="inner-page story-page"><p className="eyebrow">Adakan Mobilya · Yaklaşımımız</p><h1>Bir ev, içindeki<br />eşyalardan fazlası.</h1><div className="story-art" role="img" aria-label="Sıcak kil tonlarında duvar ve ceviz renkli mobilya silueti"><div className="art-wall"><div className="art-window" /><div className="art-sofa"><i /><i /><i /></div><div className="art-table" /></div><div className="art-floor" /></div><div className="story-text"><p className="story-lead">{site.name}, mobilyaya bir ürün olarak değil, gündelik hayatın içindeki yeriyle bakar.</p><p>Bir koltuğun akşam sohbetlerine, bir masanın uzun yemeklere, bir komodinin sabah ışığına eşlik etmesini önemseriz. Bu yüzden koleksiyonlarımızı odalardan yola çıkarak bir araya getirir; ahşabın, kumaşın ve rengin birlikte kurduğu ilişkiye odaklanırız.</p><p>Her parçanın, evde kendine ait bir yeri ve zamanla oluşan bir hikâyesi olsun isteriz.</p></div></main>
}
