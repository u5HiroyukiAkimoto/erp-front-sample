<script setup lang="ts">
const authStore = useAuthStore()
const { isLoggedIn, userInfo } = storeToRefs(authStore)
const { logout } = authStore

const permissionsStore = usePermissionsStore()
const { departments } = storeToRefs(permissionsStore)

const currentDepartment = computed(() => {
  return departments.value.map((dept) => dept.name).join(' / ')
})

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
    :department="currentDepartment"
    :is-logged-in="isLoggedIn"
    @logout="handleLogout"
  />
</template>
