import { test as base } from '@playwright/test'
import { LoginPage } from './utils/login-page'

// テスト用のフィクスチャを定義
type TestFixtures = {
  loginPage: LoginPage
}

/**
 * カスタムテストフィクスチャ
 * よく使うページオブジェクトを自動で初期化
 */
export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page)
    await use(loginPage)
  },
})

export { expect } from '@playwright/test'
