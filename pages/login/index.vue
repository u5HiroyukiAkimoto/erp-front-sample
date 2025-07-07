<script setup lang="ts">
import { useCognitoAuth } from '~/composables/auth/use-cognito-auth'

definePageMeta({
  layout: 'login',
})

const authStore = useAuthStore()
const { login: authLogin, respondToChallenge, clearChallenge } = authStore
const { hasChallenge } = storeToRefs(authStore)

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const loginLoading = ref<boolean>(false)
const loginError = ref<string | null>(null)
const newPasswordLoading = ref<boolean>(false)

const { formatCognitoError } = useCognitoAuth()

// ログイン処理
const handleLogin = async (data: { username: string; password: string }) => {
  loginLoading.value = true
  loginError.value = null

  try {
    const { success, challenge } = await authLogin(data)

    if (!success) throw new Error('ログインに失敗しました')
    if (challenge) return

    // ログイン成功
    showSuccess('ログインしました')
    await navigateTo('/')
  } catch (error) {
    const errorMessage = formatCognitoError(error as Error)
    loginError.value = errorMessage
    showError(errorMessage)
  } finally {
    loginLoading.value = false
  }
}

// 新しいパスワード設定処理
const handleNewPassword = async (data: {
  newPassword: string
  userAttributes?: Record<string, string>
}) => {
  newPasswordLoading.value = true

  try {
    const { success } = await respondToChallenge(data)

    if (!success) throw new Error('新しいパスワードの設定に失敗しました')
    showSuccess('パスワードが設定されました。ログインしました。')
    await navigateTo('/')
  } catch (error) {
    const errorMessage = formatCognitoError(error as Error)
    showError(errorMessage)
  } finally {
    newPasswordLoading.value = false
  }
}

// チャレンジをキャンセル
const handleCancelChallenge = () => {
  clearChallenge()
}

useHead({
  title: 'ログイン - MTI社内管理システム',
  meta: [
    {
      name: 'description',
      content: 'MTI社内管理システムにログインしてください。',
    },
  ],
})
</script>

<template>
  <v-app>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4" xl="3">
        <!-- チャレンジが必要な場合 -->
        <div v-if="hasChallenge">
          <ContainersAuthNewPassword
            v-model:is-loading="newPasswordLoading"
            @submit="handleNewPassword"
            @cancel="handleCancelChallenge"
          />
        </div>

        <!-- 通常のログインフォーム -->
        <div v-else>
          <ContainersAuthLoginForm
            v-model:is-loading="loginLoading"
            v-model:error="loginError"
            @submit="handleLogin"
          />
        </div>
      </v-col>
    </v-row>
  </v-app>
</template>
