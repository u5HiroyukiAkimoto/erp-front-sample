<script setup lang="ts">
import { useCognitoAuth } from '~/composables/auth/use-cognito-auth'

definePageMeta({
  // layout/loginを使う
  layout: 'login',
})

// ストア
const authStore = useAuthStore()
const { login: authLogin, respondToChallenge, clearChallenge } = authStore
const { hasChallenge, challengeName } = storeToRefs(authStore)

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// ローディングとエラー状態の管理
const loginLoading = ref<boolean>(false)
const loginError = ref<string | null>(null)
const newPasswordLoading = ref<boolean>(false)

const { formatCognitoError } = useCognitoAuth()

// ログイン処理
const handleLogin = async (data: { username: string; password: string }) => {
  loginLoading.value = true
  loginError.value = null

  try {
    const result = await authLogin(data)

    if (result.success) {
      if (result.challenge) {
        // チャレンジが必要な場合は何もしない（テンプレートで表示切り替え）
        return
      } else {
        // ログイン成功
        showSuccess('ログインしました')
        await navigateTo('/')
      }
    }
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
    const result = await respondToChallenge(data)

    if (result.success) {
      showSuccess('パスワードが設定されました。ログインしました。')
      await navigateTo('/')
    }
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

// パスワードを忘れた場合の処理
const handleForgotPassword = () => {
  // TODO: パスワードリセット処理を実装
  console.log('パスワードリセット処理')
  showSuccess('パスワードリセット機能は準備中です')
}

// ページタイトル設定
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
            :challenge-name="challengeName!"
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
            @forgot-password="handleForgotPassword"
          />
        </div>
      </v-col>
    </v-row>
  </v-app>
</template>
