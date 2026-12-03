import { expect, test } from '@playwright/test'

test('selected finish reaches the product WhatsApp enquiry', async ({ page }) => {
  await page.goto('/urun/lina-koltuk-takimi')
  for (const finish of ['Zeytin', 'Kil']) {
    await page.getByRole('button', { name: finish, exact: true }).click()
    const href = await page.getByRole('link', { name: /WhatsApp.*bilgi al/ }).getAttribute('href')
    const url = new URL(href!)
    expect(url.pathname).toBe('/905399416521')
    expect(url.searchParams.get('text')).toContain('Lina Koltuk Takımı')
    expect(url.searchParams.get('text')).toContain(finish)
  }
})

test('room discovery opens the matching catalog section', async ({ page }) => {
  await page.goto('/')
  await page.locator('#yatak-odasi').getByRole('link', { name: 'Bu odayı keşfet' }).click()
  await expect(page).toHaveURL('/katalog#yatak-odasi')
  await expect(page.locator('#yatak-odasi h2')).toBeInViewport()
})

test('mobile content starts directly after its header', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile')
  await page.goto('/')
  const header = await page.locator('.mobile-top').boundingBox()
  const main = await page.locator('main').boundingBox()
  expect(main!.y).toBeCloseTo(header!.y + header!.height, 0)
})

test('catalog title contains the brand only once', async ({ page }) => {
  await page.goto('/katalog')
  await expect(page).toHaveTitle('Katalog | Adakan Mobilya')
})

test('unknown products return 404', async ({ page }) => {
  const response = await page.goto('/urun/olmayan-urun')
  expect(response?.status()).toBe(404)
})

test('room photos load through the image optimizer', async ({ page }) => {
  await page.goto('/')
  for (const image of await page.locator('.room-image').all()) {
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true)
    const source = await image.evaluate((element: HTMLImageElement) => element.currentSrc)
    expect(new URL(source).pathname).toBe('/_next/image')
  }
})
