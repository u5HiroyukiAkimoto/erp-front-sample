<script setup lang="ts">
definePageMeta({
  // layout/loginを使う
  layout: 'login',
})

// ストア
const authStore = useAuthStore()
const {
  login: authLogin,
  respondToChallenge,
  clearError,
  clearChallenge,
} = authStore
const { isLoading, error, hasChallenge, challengeName } = storeToRefs(authStore)

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// ログイン処理
const handleLogin = async (data: { username: string; password: string }) => {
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
    } else {
      // エラー表示
      showError(result.error || 'ログインに失敗しました')
    }
  } catch (error) {
    console.error('ログインエラー:', error)
    showError('ログインに失敗しました')
  }
}

// 新しいパスワード設定処理
const handleNewPassword = async (data: {
  newPassword: string
  userAttributes?: Record<string, string>
}) => {
  try {
    const result = await respondToChallenge(data)

    if (result.success) {
      showSuccess('パスワードが設定されました。ログインしました。')
      await navigateTo('/')
    } else {
      showError(result.error || 'パスワード設定に失敗しました')
    }
  } catch (error) {
    console.error('パスワード設定エラー:', error)
    showError('パスワード設定に失敗しました')
  }
}

// チャレンジをキャンセル
const handleCancelChallenge = () => {
  clearError()
  clearChallenge()
}

// パスワードを忘れた場合の処理
const handleForgotPassword = () => {
  // TODO: パスワードリセット処理を実装
  console.log('パスワードリセット処理')
  showSuccess('パスワードリセット機能は準備中です')
}

// エラークリア処理
const handleClearError = () => {
  clearError()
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
            :challenge-name="challengeName!"
            :is-loading="isLoading"
            @submit="handleNewPassword"
            @cancel="handleCancelChallenge"
          />
        </div>

        <!-- 通常のログインフォーム -->
        <div v-else>
          <ContainersAuthLoginForm
            :is-loading="isLoading"
            :error="error"
            @submit="handleLogin"
            @clear-error="handleClearError"
            @forgot-password="handleForgotPassword"
          />
        </div>
      </v-col>
    </v-row>
  </v-app>
</template>
