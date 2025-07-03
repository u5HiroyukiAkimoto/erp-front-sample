export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()
  const { isLoggedIn } = storeToRefs(authStore)

  // ログインページとパスワードリセットページの場合は認証チェックをスキップ
  if (to.path === '/login' || to.path.startsWith('/login/reset')) return

  // ストアが未認証状態の場合、Cookieから認証情報を復元を試行
  if (!isLoggedIn.value) {
    console.log('ストアが未認証状態。Cookieから認証情報を復元中...')
    try {
      const restored = await authStore.loadFromCookies()
      if (restored) {
        console.log('middlewareでの認証情報復元に成功')
        // 認証情報の復元に成功
        return
      } else {
        console.log('middlewareでの認証情報復元: 認証情報なし')
      }
    } catch (error) {
      console.error('middlewareでの認証情報復元に失敗:', error)
      // エラーが発生した場合でも、ログインページへリダイレクト
    }
  }

  // 認証済みでない場合はログインページにリダイレクト
  if (!isLoggedIn.value) {
    console.log('未認証のため、ログインページにリダイレクト')
    return navigateTo('/login')
  }
})
