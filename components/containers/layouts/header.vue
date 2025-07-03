<script setup lang="ts">
// authストアからユーザー情報を取得
const authStore = useAuthStore()
const { isLoggedIn, userInfo } = storeToRefs(authStore)
const { logout } = authStore

// ユーザー情報をpresentationに渡すためのcomputed
const userData = computed(() => {
  if (!isLoggedIn.value || !userInfo.value) {
    return null
  }

  return {
    id: userInfo.value.id,
    email: userInfo.value.email,
    emailVerified: userInfo.value.emailVerified,
    givenName: userInfo.value.givenName,
    familyName: userInfo.value.familyName,
    departmentId: userInfo.value.departmentId,
  }
})

// ユーザーの表示名を生成（given_name + family_nameを使用）
const displayName = computed(() => {
  if (!userData.value) return ''

  // given_nameとfamily_nameが両方ある場合
  if (userData.value.familyName && userData.value.givenName) {
    return `${userData.value.familyName}\u3000${userData.value.givenName}`
  }

  // どちらか一方だけの場合
  if (userData.value.familyName) {
    return userData.value.familyName
  }
  if (userData.value.givenName) {
    return userData.value.givenName
  }

  // フォールバック：emailのローカル部分を使用
  const emailLocal = userData.value.email.split('@')[0]
  return emailLocal
})

// 部署情報（department_idから取得または固定値）
const department = computed(() => {
  if (!userData.value) {
    return 'モバイル事業部' // デフォルト値
  }

  /**
   * FIXME: 部署情報の取得方法
   * custom:department_idに基づく部署判定
   */
  if (userData.value.departmentId) {
    switch (userData.value.departmentId) {
      case '1':
        return 'モバイル事業部'
      case '2':
        return 'ウェブ事業部'
      case '3':
        return '管理部'
      case '4':
        return '営業部'
      case '5':
        return '開発部'
      default:
        return 'モバイル事業部'
    }
  }

  return 'モバイル事業部' // デフォルト値
})

/**
 * FIXME: 役職情報の取得方法
 * 現在は固定値を使用
 */
const position = computed(() => {
  return '部長' // デフォルト値
})

// ログアウト処理
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const handleLogout = async () => {
  try {
    await logout()
    showSuccess('ログアウトしました')
  } catch (error) {
    console.error('ログアウトエラー:', error)
    showError('ログアウトに失敗しました。再度お試しください。')
  }
}
</script>

<template>
  <UiLayoutsHeader
    :user-data="userData"
    :display-name="displayName"
    :department="department"
    :position="position"
    :is-logged-in="isLoggedIn"
    @logout="handleLogout"
  />
</template>
