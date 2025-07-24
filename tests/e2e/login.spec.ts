import { test, expect } from '@playwright/test'
import { LoginPage } from './utils/login-page'
import { waitForPageLoad } from './utils/test-helpers'

test.describe('ログイン機能', () => {
  let loginPage: LoginPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.goto()
    await waitForPageLoad(page)
  })

  test('ログインページが正常に表示されること', async ({ page }) => {
    // ページの要素が正しく読み込まれていることを確認
    await loginPage.isPageLoaded()

    // ページタイトルまたは見出しを確認
    await expect(
      page.locator('h1, h2, [data-testid="login-title"]').first()
    ).toBeVisible()
  })

  test('フォームの必須入力チェック', async () => {
    // まず有効な入力をして、その後クリアしてバリデーションをトリガー
    await loginPage.fillUsername('test@example.com')
    await loginPage.fillPassword('password')

    // 入力をクリア
    await loginPage.fillUsername('')
    await loginPage.fillPassword('')

    // ログインボタンが無効状態であることを確認するか、またはフォーカスを外してバリデーションをトリガー
    await loginPage.pressKey('Tab')

    // エラーメッセージまたはバリデーションが表示されるまで待つ
    await loginPage.waitFor(1000)

    // ログインボタンが無効状態であることを確認
    const isDisabled = await loginPage.isLoginButtonDisabled()
    expect(isDisabled).toBe(true)
  })

  test('フォーム入力後にボタンが有効になること', async () => {
    // 有効な入力を行う
    await loginPage.fillUsername('test@example.com')
    await loginPage.fillPassword('password123')

    // ログインボタンが有効になることを確認
    const isEnabled = await loginPage.isLoginButtonEnabled()
    expect(isEnabled).toBe(true)
  })
})
