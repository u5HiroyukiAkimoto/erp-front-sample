export default defineNuxtRouteMiddleware((to) => {
  const authStore = useAuthStore()

  // ログインページの場合は認証チェックをスキップ
  if (to.path === '/login') {
    return
  }

  // 認証済みでない場合はログインページにリダイレクト
  if (!authStore.isLoggedIn) {
    return navigateTo('/login')
  }
})
