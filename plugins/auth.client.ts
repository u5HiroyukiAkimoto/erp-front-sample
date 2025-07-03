export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()

  // アプリケーション起動時にCookieから認証情報を復元
  if (import.meta.client) {
    console.log('アプリケーション起動時の認証情報復元を開始')
    try {
      const restored = await authStore.loadFromCookies()
      if (restored) {
        console.log('アプリケーション起動時の認証情報復元に成功')
      } else {
        console.log(
          'アプリケーション起動時の認証情報復元: 認証情報なし、またはリフレッシュに失敗'
        )
      }
    } catch (error) {
      console.error('アプリケーション起動時の認証情報復元に失敗:', error)
      // エラーが発生しても、アプリケーションの起動は継続
    }

    // 定期的な認証状態チェック（30分ごと）
    const checkInterval = setInterval(async () => {
      const { isLoggedIn } = storeToRefs(authStore)
      if (isLoggedIn.value) {
        try {
          console.log('定期的な認証状態チェックを実行中...')
          const refreshResult = await authStore.loadFromCookies()
          if (!refreshResult) {
            console.log(
              '定期チェック: 認証状態の維持に失敗、ログアウトされる可能性があります'
            )
          } else {
            console.log('定期チェック: 認証状態を正常に維持しました')
          }
        } catch (error) {
          console.error('定期的な認証状態チェックでエラー:', error)
        }
      }
    }, 30 * 60 * 1000) // 30分ごと

    // ページを離れる際にインターバルをクリア
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        clearInterval(checkInterval)
      })
    }
  }
})
