export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()
  const { isLoggedIn } = storeToRefs(authStore)
  const { loadFromCookies } = authStore
  // ログインページとパスワードリセットページの場合は認証チェックをスキップ
  if (to.path === '/login' || to.path.startsWith('/login/reset')) return

  // ストアが未認証状態の場合、Cookieから認証情報を復元を試行
  if (isLoggedIn.value) return

  try {
    await loadFromCookies()
  } catch (error) {
    console.error('middlewareでの認証情報復元に失敗:', error)
    // エラーが発生した場合でも、ログインページへリダイレクト
  }

  // loadFromCookiesが成功しても、認証状態が未ログインの場合はログインページへリダイレクト
  if (isLoggedIn.value) return
  return navigateTo('/login')
})
