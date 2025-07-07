export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()
  const { isLoggedIn } = storeToRefs(authStore)
  const { loadFromCookies } = authStore

  // アプリケーション起動時にCookieから認証情報を復元
  if (!import.meta.client) return

  try {
    await loadFromCookies()
  } catch (error) {
    console.error('Cookieからの認証情報の復元に失敗しました:', error)
  }

  // 定期的な認証状態チェック（30分ごと）
  const checkInterval = setInterval(async () => {
    if (!isLoggedIn.value) return
    try {
      await loadFromCookies()
    } catch (error) {
      console.error('認証状態のチェックに失敗しました:', error)
    }
  }, 30 * 60 * 1000) // 30分ごと

  // ページを離れる際にインターバルをクリア
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => {
      clearInterval(checkInterval)
    })
  }
})
