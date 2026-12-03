import { products } from '@/data/products'

export type QuoteLine = { slug: string; finish: string; quantity: number }
export type Selections = { favorites: string[]; quotes: QuoteLine[] }
export const emptySelections: Selections = { favorites: [], quotes: [] }
export const selectionStorageKey = 'adakan-selections-v1'

export function normalizeSearch(value: string) {
  return value.toLocaleLowerCase('tr').replaceAll('ı', 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export function quoteKey(line: Pick<QuoteLine, 'slug' | 'finish'>) {
  return `${line.slug}:${line.finish}`
}

export function normalizeQuantity(value: number) {
  return Number.isFinite(value) ? Math.min(99, Math.max(1, Math.round(value))) : 1
}

export function mergeQuotes(lines: QuoteLine[]): QuoteLine[] {
  const merged = new Map<string, QuoteLine>()
  for (const line of lines) {
    const key = quoteKey(line)
    const previous = merged.get(key)
    merged.set(key, { ...line, quantity: normalizeQuantity((previous?.quantity ?? 0) + line.quantity) })
  }
  return [...merged.values()]
}

export function readSelections(raw: string | null): Selections {
  try {
    const value: unknown = JSON.parse(raw ?? 'null')
    if (!value || typeof value !== 'object' || !('version' in value) || value.version !== 1) return emptySelections
    const saved = value as { favorites?: unknown; quotes?: unknown }
    const favorites = Array.isArray(saved.favorites)
      ? [...new Set(saved.favorites.filter((slug): slug is string => typeof slug === 'string' && products.some(product => product.slug === slug)))]
      : []
    const quotes: QuoteLine[] = []
    if (Array.isArray(saved.quotes)) {
      for (const candidate of saved.quotes) {
        if (!candidate || typeof candidate !== 'object') continue
        const { slug, finish, quantity } = candidate
        const product = products.find(product => product.slug === slug)
        if (!product || !product.finish.some(option => option.name === finish) || typeof quantity !== 'number' || !Number.isFinite(quantity)) continue
        quotes.push({ slug: product.slug, finish, quantity: normalizeQuantity(quantity) })
      }
    }
    return { favorites, quotes: mergeQuotes(quotes) }
  } catch {
    return emptySelections
  }
}

export function quoteMessage(lines: QuoteLine[]) {
  const items = lines.flatMap(line => {
    const product = products.find(product => product.slug === line.slug)
    return product ? [`${product.name} — ${line.finish} — ${line.quantity} adet`] : []
  })
  return `Merhaba, aşağıdaki ürünler için fiyat ve teslimat bilgisi almak istiyorum:\n\n${items.map((item, index) => `${index + 1}. ${item}`).join('\n')}`
}
