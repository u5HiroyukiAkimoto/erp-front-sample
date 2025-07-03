export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  const { isLoggedIn } = storeToRefs(authStore)

  // ログインページとパスワードリセットページの場合は認証チェックをスキップ
  if (to.path === '/login' || to.path.startsWith('/login/reset')) return

  // 認証済みでない場合はログインページにリダイレクト
  if (!isLoggedIn.value) {
    return navigateTo('/login')
  }
})
