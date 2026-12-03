export type Product = {
  slug: string
  name: string
  room: 'Oturma odası' | 'Yatak odası' | 'Yemek odası'
  category: string
  dimensions: { width: number; depth: number; height: number }
  finish: { name: string; color: string }[]
  image: string
  position?: { x: number; y: number }
}

export const products: Product[] = [
  { slug: 'lina-koltuk-takimi', name: 'Lina Koltuk Takımı', room: 'Oturma odası', category: 'Koltuk takımı', dimensions: { width: 238, depth: 96, height: 82 }, finish: [{ name: 'Keten', color: '#eee8dd' }, { name: 'Kil', color: '#a9634f' }, { name: 'Zeytin', color: '#60634a' }], image: '/images/room-living.png', position: { x: 36, y: 52 } },
  { slug: 'vera-koltuk', name: 'Vera Koltuk', room: 'Oturma odası', category: 'Koltuk takımı', dimensions: { width: 218, depth: 92, height: 80 }, finish: [{ name: 'Keten', color: '#eee8dd' }, { name: 'Ceviz', color: '#79583f' }], image: '/images/room-living.png', position: { x: 48, y: 64 } },
  { slug: 'atlas-tv-unitesi', name: 'Atlas TV Ünitesi', room: 'Oturma odası', category: 'TV ünitesi', dimensions: { width: 180, depth: 42, height: 54 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Doğal meşe', color: '#79583f' }], image: '/images/room-living.png', position: { x: 70, y: 44 } },
  { slug: 'mira-tv-unitesi', name: 'Mira TV Ünitesi', room: 'Oturma odası', category: 'TV ünitesi', dimensions: { width: 210, depth: 40, height: 48 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Kırık krem', color: '#eee8dd' }], image: '/images/room-living.png' },
  { slug: 'nora-sehpa', name: 'Nora Sehpa', room: 'Oturma odası', category: 'Sehpa', dimensions: { width: 110, depth: 65, height: 38 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Doğal meşe', color: '#79583f' }], image: '/images/room-living.png', position: { x: 56, y: 76 } },
  { slug: 'yama-sehpa', name: 'Yama Yan Sehpa', room: 'Oturma odası', category: 'Sehpa', dimensions: { width: 48, depth: 48, height: 52 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Zeytin', color: '#60634a' }], image: '/images/room-living.png' },
  { slug: 'vera-yatak-odasi', name: 'Vera Yatak Odası', room: 'Yatak odası', category: 'Yatak odası', dimensions: { width: 260, depth: 210, height: 112 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Kırık krem', color: '#eee8dd' }], image: '/images/room-bedroom.png', position: { x: 49, y: 62 } },
  { slug: 'lodos-yatak', name: 'Lodos Yatak', room: 'Yatak odası', category: 'Yatak odası', dimensions: { width: 180, depth: 210, height: 108 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Doğal meşe', color: '#79583f' }], image: '/images/room-bedroom.png', position: { x: 62, y: 72 } },
  { slug: 'vera-komodin', name: 'Vera Komodin', room: 'Yatak odası', category: 'Yatak odası', dimensions: { width: 55, depth: 42, height: 48 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Kırık krem', color: '#eee8dd' }], image: '/images/room-bedroom.png' },
  { slug: 'ada-sifonyer', name: 'Ada Şifonyer', room: 'Yatak odası', category: 'Yatak odası', dimensions: { width: 120, depth: 46, height: 82 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Zeytin', color: '#60634a' }], image: '/images/room-bedroom.png' },
  { slug: 'sahil-yemek-masasi', name: 'Sahil Yemek Masası', room: 'Yemek odası', category: 'Yemek odası', dimensions: { width: 200, depth: 100, height: 76 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Doğal meşe', color: '#79583f' }], image: '/images/room-dining.png', position: { x: 55, y: 65 } },
  { slug: 'sahil-sandalye', name: 'Sahil Sandalye', room: 'Yemek odası', category: 'Yemek odası', dimensions: { width: 48, depth: 52, height: 82 }, finish: [{ name: 'Keten', color: '#eee8dd' }, { name: 'Zeytin', color: '#60634a' }], image: '/images/room-dining.png', position: { x: 38, y: 67 } },
  { slug: 'yama-yemek-masasi', name: 'Yama Yemek Masası', room: 'Yemek odası', category: 'Yemek odası', dimensions: { width: 180, depth: 90, height: 75 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Kırık krem', color: '#eee8dd' }], image: '/images/room-dining.png' },
  { slug: 'lodos-konsol', name: 'Lodos Konsol', room: 'Yemek odası', category: 'Yemek odası', dimensions: { width: 160, depth: 42, height: 78 }, finish: [{ name: 'Ceviz', color: '#79583f' }, { name: 'Doğal meşe', color: '#79583f' }], image: '/images/room-dining.png', position: { x: 76, y: 48 } },
]

export const rooms = [
  { name: 'Oturma odası', id: 'oturma-odasi', image: '/images/room-living.png', note: 'Günün yavaşladığı yer.', wall: 'clay' },
  { name: 'Yatak odası', id: 'yatak-odasi', image: '/images/room-bedroom.png', note: 'Kendine döndüğün alan.', wall: 'olive' },
  { name: 'Yemek odası', id: 'yemek-odasi', image: '/images/room-dining.png', note: 'Birlikte geçirilen zaman.', wall: 'walnut' },
] as const
