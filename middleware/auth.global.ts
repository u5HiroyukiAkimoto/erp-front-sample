export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()
  const { isLoggedIn } = storeToRefs(authStore)

  // ログインページの場合は認証チェックをスキップ
  if (to.path === '/login') return

  // 認証済みでない場合はログインページにリダイレクト
  if (!isLoggedIn.value) {
    return navigateTo('/login')
  }
})
