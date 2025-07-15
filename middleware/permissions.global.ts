export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()
  const permissionsStore = usePermissionsStore()
  const { isLoggedIn } = storeToRefs(authStore)
  const { hasPermissions } = storeToRefs(permissionsStore)
  const { fetchUserPermissions, canAccessPage } = permissionsStore

  // ログインページ、パスワードリセットページ、インデックスページの場合は権限チェックをスキップ
  if (
    to.path === '/login' ||
    to.path.startsWith('/login/reset') ||
    to.path === '/'
  ) {
    return
  }

  // ログインしていない場合は認証middlewareがリダイレクトするのでここでは何もしない
  if (!isLoggedIn.value) {
    return
  }

  try {
    // 権限情報がない場合は取得
    if (!hasPermissions.value) {
      await fetchUserPermissions()
    }

    // ページアクセス権限をチェック
    if (!canAccessPage(to.path)) {
      console.warn(`アクセス権限がありません: ${to.path}`)

      // 権限がない場合は403エラーページまたはホームページにリダイレクト
      throw createError({
        statusCode: 403,
        statusMessage: 'このページにアクセスする権限がありません。',
      })
    }
  } catch (error: unknown) {
    console.error('権限チェック中にエラーが発生しました:', error)

    // 権限取得に失敗した場合、エラーページを表示
    if (
      error &&
      typeof error === 'object' &&
      'statusCode' in error &&
      error.statusCode === 403
    ) {
      throw error
    }

    throw createError({
      statusCode: 500,
      statusMessage: '権限確認中にエラーが発生しました。',
    })
  }
})
