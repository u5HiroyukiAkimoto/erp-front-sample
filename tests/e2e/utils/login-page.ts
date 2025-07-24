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
   * ログインページに移動
   */
  async goto() {
    await this.page.goto('/login')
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
   * ページの要素が正しく表示されているかチェック
   */
  async isPageLoaded() {
    await this.page.locator(this.selectors.usernameField).first().waitFor()
    await this.page.locator(this.selectors.passwordField).first().waitFor()
    await this.page.locator(this.selectors.loginButton).first().waitFor()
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
