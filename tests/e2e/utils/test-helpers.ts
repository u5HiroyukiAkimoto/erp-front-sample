import type { Page } from '@playwright/test'

/**
 * ページの読み込み完了を待つ（クロスプラットフォーム対応）
 */
export async function waitForPageLoad(
  page: Page,
  options?: { timeout?: number }
) {
  const timeout = options?.timeout || 30000

  try {
    // まずDOMContentLoadedを待つ
    await page.waitForLoadState('domcontentloaded', { timeout: timeout / 2 })

    // 次に重要な要素が表示されるまで待つ
    await Promise.race([
      // body要素が表示されるまで待つ
      page.locator('body').waitFor({ state: 'visible', timeout: timeout / 4 }),
      // または主要なコンテンツ要素が表示されるまで待つ
      page
        .locator('main, .v-application, #app, [data-app]')
        .first()
        .waitFor({
          state: 'visible',
          timeout: timeout / 4,
        }),
    ])

    // 最後にネットワークアイドルを試みるが、失敗しても続行
    try {
      await page.waitForLoadState('networkidle', { timeout: 5000 })
    } catch {
      // Windows環境ではnetworkidleが不安定なため、エラーを無視
      console.log(
        'networkidle timeout - continuing anyway (this is normal on Windows)'
      )
    }
  } catch (error) {
    console.log('Page load wait error:', error)
    // エラーが発生しても続行（ページが部分的に読み込まれている可能性）
  }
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

/**
 * より堅牢なページ読み込み待機（Windows環境対応）
 */
export async function waitForPageReadyState(page: Page, timeout = 30000) {
  try {
    await page.waitForFunction(() => document.readyState === 'complete', {
      timeout,
    })
  } catch {
    // タイムアウトしても続行
  }
}

/**
 * 要素が安定するまで待つ（DOM変更が止まるまで）
 */
export async function waitForElementStable(
  page: Page,
  selector: string,
  timeout = 10000
) {
  const element = page.locator(selector)
  await element.waitFor({ state: 'visible', timeout })

  // 要素のバウンディングボックスが安定するまで待つ
  let previousBox = await element.boundingBox()
  for (let i = 0; i < 5; i++) {
    await page.waitForTimeout(100)
    const currentBox = await element.boundingBox()
    if (
      previousBox &&
      currentBox &&
      previousBox.x === currentBox.x &&
      previousBox.y === currentBox.y &&
      previousBox.width === currentBox.width &&
      previousBox.height === currentBox.height
    ) {
      break
    }
    previousBox = currentBox
  }
}
