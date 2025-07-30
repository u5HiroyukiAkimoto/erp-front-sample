import type { Page } from '@playwright/test'

/**
 * ログインページのページオブジェクト
 */
export class LoginPage {
  constructor(private page: Page) {}

  // ページインスタンスにアクセスするためのgetter
  get pageInstance(): Page {
    return this.page
  }

  // セレクタ
  private selectors = {
    usernameField:
      'input[type="email"], input[type="text"], input[name*="username"], input[name*="email"]',
    passwordField: 'input[type="password"]',
    loginButton:
      'button[type="submit"], button:has-text("ログイン"), button:has-text("Login")',
    errorMessage: '.error, .v-messages__message, [data-testid="error"]',
  }

  /**
   * ログインページに移動（Windows環境対応）
   */
  async goto() {
    await this.page.goto('/login', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    })

    // ページが安定するまで少し待つ
    await this.page.waitForTimeout(1000)
  }

  /**
   * ユーザー名を入力
   */
  async fillUsername(username: string) {
    await this.page.locator(this.selectors.usernameField).first().fill(username)
  }

  /**
   * パスワードを入力
   */
  async fillPassword(password: string) {
    await this.page.locator(this.selectors.passwordField).first().fill(password)
  }

  /**
   * ログインボタンをクリック
   */
  async clickLogin() {
    await this.page.locator(this.selectors.loginButton).first().click()
  }

  /**
   * ログインを実行
   */
  async login(username: string, password: string) {
    await this.fillUsername(username)
    await this.fillPassword(password)
    await this.clickLogin()
  }

  /**
   * エラーメッセージが表示されているかチェック
   */
  async isErrorMessageVisible() {
    return await this.page
      .locator(this.selectors.errorMessage)
      .first()
      .isVisible()
  }

  /**
   * ページの要素が正しく表示されているかチェック（Windows環境対応）
   */
  async isPageLoaded() {
    // より寛容な待機戦略
    const timeout = 15000

    try {
      await Promise.all([
        this.page.locator(this.selectors.usernameField).first().waitFor({
          state: 'visible',
          timeout,
        }),
        this.page.locator(this.selectors.passwordField).first().waitFor({
          state: 'visible',
          timeout,
        }),
        this.page.locator(this.selectors.loginButton).first().waitFor({
          state: 'visible',
          timeout,
        }),
      ])
    } catch (error) {
      // より詳細なエラー情報をログに出力
      console.log('Page load check failed:', error)

      // 個別にチェックして、どの要素が見つからないかを確認
      const elements = [
        { name: 'username field', selector: this.selectors.usernameField },
        { name: 'password field', selector: this.selectors.passwordField },
        { name: 'login button', selector: this.selectors.loginButton },
      ]

      for (const element of elements) {
        const isVisible = await this.page
          .locator(element.selector)
          .first()
          .isVisible()
        console.log(`${element.name}: ${isVisible ? 'visible' : 'not visible'}`)
      }

      throw error
    }
  }

  /**
   * ログインボタンが有効かどうかチェック
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.page
      .locator(this.selectors.loginButton)
      .first()
      .isEnabled()
  }

  /**
   * ログインボタンが無効かどうかチェック
   */
  async isLoginButtonDisabled(): Promise<boolean> {
    return await this.page
      .locator(this.selectors.loginButton)
      .first()
      .isDisabled()
  }

  /**
   * キーボードイベントを送信
   */
  async pressKey(key: string) {
    await this.page.keyboard.press(key)
  }

  /**
   * 指定時間待機
   */
  async waitFor(milliseconds: number) {
    await this.page.waitForTimeout(milliseconds)
  }
}
