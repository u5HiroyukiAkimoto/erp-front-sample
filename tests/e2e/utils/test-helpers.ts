import type { Page } from '@playwright/test'

/**
 * ページの読み込み完了を待つ
 */
export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState('networkidle')
}

/**
 * スクリーンショットを撮る（デバッグ用）
 */
export async function takeScreenshot(page: Page, name: string) {
  await page.screenshot({ path: `test-results/${name}.png`, fullPage: true })
}

/**
 * ローカルストレージをクリア
 */
export async function clearLocalStorage(page: Page) {
  await page.evaluate(() => {
    localStorage.clear()
  })
}

/**
 * セッションストレージをクリア
 */
export async function clearSessionStorage(page: Page) {
  await page.evaluate(() => {
    sessionStorage.clear()
  })
}

/**
 * すべてのストレージをクリア
 */
export async function clearAllStorage(page: Page) {
  await clearLocalStorage(page)
  await clearSessionStorage(page)
}

/**
 * 要素が表示されるまで待つ
 */
export async function waitForElement(
  page: Page,
  selector: string,
  timeout = 10000
) {
  await page.locator(selector).waitFor({ state: 'visible', timeout })
}

/**
 * モバイルビューポートに設定
 */
export async function setMobileViewport(page: Page) {
  await page.setViewportSize({ width: 375, height: 667 })
}

/**
 * デスクトップビューポートに設定
 */
export async function setDesktopViewport(page: Page) {
  await page.setViewportSize({ width: 1280, height: 720 })
}

/**
 * ページ内のテキストの存在を確認
 */
export async function hasText(page: Page, text: string): Promise<boolean> {
  try {
    await page.getByText(text).waitFor({ timeout: 5000 })
    return true
  } catch {
    return false
  }
}

/**
 * フォーム入力をクリア
 */
export async function clearInput(page: Page, selector: string) {
  await page.locator(selector).clear()
}

/**
 * Enterキーを押下
 */
export async function pressEnter(page: Page) {
  await page.keyboard.press('Enter')
}

/**
 * ページのタイトルを取得
 */
export async function getPageTitle(page: Page): Promise<string> {
  return await page.title()
}
