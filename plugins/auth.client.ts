export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()

  // アプリケーション起動時にCookieから認証情報を復元
  if (import.meta.client) {
    await authStore.loadFromCookies()
  }
})
