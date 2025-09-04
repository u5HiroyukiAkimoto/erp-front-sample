export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()
  const permissionsStore = usePermissionsStore()
  const snackbarStore = useSnackbarStore()
  const { showError } = snackbarStore
  const { isLoggedIn } = storeToRefs(authStore)
  const { hasPermissions } = storeToRefs(permissionsStore)
  const { fetchUserPermissions, canAccessPage } = permissionsStore

  // ログインページ、パスワードリセットページ、インデックスページの場合は権限チェックをスキップ
  if (to.path === '/login' || to.path.startsWith('/login/reset')) return

  // ログインしていない場合は認証middlewareがリダイレクトするのでここでは何もしない
  if (!isLoggedIn.value) return

  try {
    // 権限情報がない場合は取得
    if (!hasPermissions.value) {
      await fetchUserPermissions()
    }

    // ページアクセス権限をチェック
    if (!canAccessPage(to.path)) {
      console.warn(`アクセス権限がありません: ${to.path}`)
      showError('このページにアクセスする権限がありません。')
      return navigateTo('/')
    }
  } catch (error: unknown) {
    console.error('権限チェック中にエラーが発生しました:', error)

    // トークン起因（認証エラー / CORS により 401 ヘッダを取得できないケース含む）と推定できる場合はログアウト
    type MaybeHttpError = {
      message?: unknown
      status?: number
      statusCode?: number
    }
    const errObj: MaybeHttpError =
      typeof error === 'object' && error !== null
        ? (error as MaybeHttpError)
        : {}
    const msg =
      typeof errObj.message === 'string'
        ? errObj.message
        : errObj.message
        ? String(errObj.message)
        : ''
    const status = errObj.status ?? errObj.statusCode
    const isAuthError =
      status === 401 ||
      /401/.test(msg) ||
      msg.includes('認証') ||
      msg.includes('Failed to fetch')

    if (isAuthError) {
      // クッキー削除 & ログイン画面へ（logout 内で navigateTo('/login') 実行）
      const authStore = useAuthStore()
      await authStore.logout()
      showError('再ログインが必要です。もう一度サインインしてください。')
      return
    }

    // それ以外は一般エラーとして通知しログインページへ誘導（ホームへ戻すと無限リダイレクトになる恐れ）
    showError('権限確認中にエラーが発生しました。再ログインしてください。')
    return navigateTo('/login')
  }
})
