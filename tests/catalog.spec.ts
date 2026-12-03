import { expect, test } from '@playwright/test'

test('search and room filters combine and can be reset', async ({ page }) => {
  await page.goto('/katalog')
  await page.getByRole('searchbox', { name: 'Ürün ara' }).fill('SIFONYER')
  await expect(page.locator('.product-row')).toHaveCount(1)
  await expect(page.locator('.product-row h3')).toHaveText('Ada Şifonyer')
  await page.getByLabel('Oda filtresi').selectOption('oturma-odasi')
  await expect(page.getByText('Aramana uygun ürün bulunamadı.')).toBeVisible()
  await page.getByRole('button', { name: 'Filtreleri temizle', exact: true }).click()
  await expect(page.locator('.product-row')).toHaveCount(14)
})

test('favorites persist across navigation and reload', async ({ page }) => {
  await page.goto('/urun/lina-koltuk-takimi')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı favorilere ekle' }).click()
  await page.goto('/katalog')
  await page.getByRole('button', { name: /Favorilerim/ }).click()
  await expect(page.locator('.product-row')).toHaveCount(1)
  await page.reload()
  await page.getByRole('button', { name: /Favorilerim/ }).click()
  await expect(page.locator('.product-row h3')).toHaveText('Lina Koltuk Takımı')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı favorilerden çıkar' }).click()
  await expect(page.getByText('Henüz favori ürünün yok.')).toBeVisible()
})

test('multiple products keep finishes and quantities in the WhatsApp enquiry', async ({ page }) => {
  await page.goto('/urun/lina-koltuk-takimi')
  await page.getByRole('button', { name: 'Zeytin', exact: true }).click()
  await page.getByRole('button', { name: 'Lina Koltuk Takımı teklif listesine ekle' }).click()
  await page.goto('/urun/sahil-sandalye')
  await page.getByRole('button', { name: 'Sahil Sandalye teklif listesine ekle' }).click()
  await page.getByRole('link', { name: /Teklif listesine git/ }).click()
  await expect(page.locator('.quote-item')).toHaveCount(2)
  await page.getByLabel('Sahil Sandalye adedi').fill('4')
  await page.getByLabel('Sahil Sandalye adedi').blur()
  await page.getByLabel('Sahil Sandalye rengi').selectOption('Zeytin')
  await page.reload()
  await expect(page.getByLabel('Sahil Sandalye adedi')).toHaveValue('4')
  const href = await page.getByRole('link', { name: 'Listeyi WhatsApp ile gönder' }).getAttribute('href')
  const message = new URL(href!).searchParams.get('text')!
  expect(message).toContain('Lina Koltuk Takımı — Zeytin — 1 adet')
  expect(message).toContain('Sahil Sandalye — Zeytin — 4 adet')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı listeden çıkar' }).click()
  await expect(page.locator('.quote-item')).toHaveCount(1)
  await page.getByRole('button', { name: 'Listeyi temizle' }).click()
  await expect(page.getByText('Teklif listen henüz boş.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Listeyi WhatsApp ile gönder' })).toHaveCount(0)
})

test('corrupt saved data does not break the catalog', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('adakan-selections-v1', '{broken'))
  await page.goto('/katalog')
  await expect(page.locator('.product-row')).toHaveCount(14)
  await page.getByRole('button', { name: 'Lina Koltuk Takımı favorilere ekle' }).click()
  await expect(page.getByRole('button', { name: 'Lina Koltuk Takımı favorilerden çıkar' })).toHaveAttribute('aria-pressed', 'true')
})

test('catalog and quote controls fit a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/katalog')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı teklif listesine ekle' }).click()
  await expect(page.locator('.quote-item')).toHaveCount(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('blocked storage keeps selections usable in the current session', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError') } })
  })
  await page.goto('/katalog')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı teklif listesine ekle' }).click()
  await expect(page.locator('.quote-item')).toHaveCount(1)
  await expect(page.getByText('Tarayıcı kayıt izni vermedi; seçimlerin yalnızca bu oturumda kalacak.')).toBeVisible()
  await page.getByRole('button', { name: 'Lina Koltuk Takımı favorilere ekle' }).click()
  await page.getByRole('button', { name: /Favorilerim/ }).click()
  await expect(page.locator('.product-row')).toHaveCount(1)
})

test('favorites synchronize across open tabs', async ({ page, context }) => {
  await page.goto('/katalog')
  const second = await context.newPage()
  await second.goto('/katalog')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı favorilere ekle' }).click()
  await expect(second.getByRole('button', { name: 'Lina Koltuk Takımı favorilerden çıkar' })).toHaveAttribute('aria-pressed', 'true')
  await second.close()
})

test('invalid saved products and finishes are discarded', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('adakan-selections-v1', JSON.stringify({
    version: 1,
    favorites: ['missing-product', 'lina-koltuk-takimi', 'lina-koltuk-takimi'],
    quotes: [
      { slug: 'missing-product', finish: 'Keten', quantity: 1 },
      { slug: 'lina-koltuk-takimi', finish: 'missing-finish', quantity: 1 },
      { slug: 'lina-koltuk-takimi', finish: 'Keten', quantity: 500 },
    ],
  })))
  await page.goto('/katalog')
  await expect(page.locator('.quote-item')).toHaveCount(1)
  await expect(page.getByLabel('Lina Koltuk Takımı adedi')).toHaveValue('99')
  await page.getByRole('button', { name: /Favorilerim/ }).click()
  await expect(page.locator('.product-row')).toHaveCount(1)
})

test('changing a finish merges matching lines and clamps quantities', async ({ page }) => {
  await page.goto('/urun/lina-koltuk-takimi')
  await page.getByRole('button', { name: 'Lina Koltuk Takımı teklif listesine ekle' }).click()
  await page.getByRole('button', { name: 'Kil', exact: true }).click()
  await page.getByRole('button', { name: 'Lina Koltuk Takımı teklif listesine ekle' }).click()
  await page.getByRole('link', { name: /Teklif listesine git/ }).click()
  await expect(page.locator('.quote-item')).toHaveCount(2)
  await page.locator('.quote-item').last().getByRole('combobox').selectOption('Keten')
  await expect(page.locator('.quote-item')).toHaveCount(1)
  const quantity = page.getByLabel('Lina Koltuk Takımı adedi')
  await expect(quantity).toHaveValue('2')
  await quantity.fill('0')
  await quantity.blur()
  await expect(quantity).toHaveValue('1')
  await quantity.fill('200')
  await quantity.blur()
  await expect(quantity).toHaveValue('99')
  await quantity.fill('200')
  await quantity.blur()
  await expect(quantity).toHaveValue('99')
})
