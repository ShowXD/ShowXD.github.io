import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

const sections = ['principles', 'work', 'experience', 'toolbox', 'beyond-code', 'contact']

function isMobile(page: Page) {
  return (page.viewportSize()?.width ?? 0) < 768
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test('skip link is the first focusable element and targets main content', async ({ page }) => {
  await page.keyboard.press('Tab')
  const skipLink = page.locator('.skip-link')
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toHaveAttribute('href', '#main-content')
})

test('navigation links reach every section', async ({ page }) => {
  const nav = page.getByRole('navigation').filter({ visible: true })
  if (isMobile(page))
    await page.getByRole('button', { name: 'Menu' }).click()

  for (const id of sections) {
    await nav.locator(`a[href="#${id}"]`).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`)).toBeInViewport()
    if (isMobile(page))
      await page.getByRole('button', { name: 'Menu' }).click()
  }
})

test('language toggle switches content and document language', async ({ page }) => {
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('#principles-title')).toHaveText('Engineering principles')

  await page.getByRole('button', { name: /Switch language/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW')
  await expect(page.locator('#principles-title')).toHaveText('工程原則')

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-TW')
})

for (const locale of ['en', 'zh-TW']) {
  test(`no horizontal overflow (${locale})`, async ({ page }) => {
    await page.evaluate(value => localStorage.setItem('locale', value), locale)
    await page.reload()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}
