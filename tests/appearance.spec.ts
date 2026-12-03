import { expect, test } from '@playwright/test'

for (const [name, path] of [
  ['home', '/'],
  ['catalog', '/katalog'],
  ['product', '/urun/lina-koltuk-takimi'],
  ['about', '/hakkimizda'],
  ['contact', '/iletisim'],
]) {
  test(`${name} preserves layout and typography`, async ({ page }) => {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    // Image pixels are masked because Next.js will recompress the same source.
    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: true,
      mask: [page.locator('img')],
      animations: 'disabled',
    })
  })
}
