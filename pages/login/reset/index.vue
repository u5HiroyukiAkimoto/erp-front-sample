<script setup lang="ts">
import { useCognitoAuth } from '~/composables/auth/use-cognito-auth'

definePageMeta({
  layout: 'login',
})

// ストア
const authStore = useAuthStore()
const { requestPasswordReset, confirmPasswordReset, clearPasswordReset } =
  authStore
const { hasPasswordReset, resetCodeDeliveryDestination } =
  storeToRefs(authStore)

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// ローディング状態の管理
const requestLoading = ref<boolean>(false)
const confirmLoading = ref<boolean>(false)
const requestError = ref<string | null>(null)
const confirmError = ref<string | null>(null)

const { formatCognitoError } = useCognitoAuth()

// パスワードリセット申請処理
const handlePasswordResetRequest = async (data: { username: string }) => {
  requestLoading.value = true
  requestError.value = null

  try {
    const { success, destination } = await requestPasswordReset(data)

    if (!success) throw new Error('パスワードリセットの申請に失敗しました')
    showSuccess(
      destination
        ? `確認コードを ${destination} に送信しました`
        : '確認コードを送信しました'
    )
  } catch (error) {
    const errorMessage = formatCognitoError(error as Error)
    requestError.value = errorMessage
    showError(errorMessage)
  } finally {
    requestLoading.value = false
  }
}

// パスワードリセット確認処理
const handlePasswordResetConfirm = async (data: {
  username: string
  confirmationCode: string
  newPassword: string
}) => {
  confirmLoading.value = true
  confirmError.value = null

  try {
    const { success } = await confirmPasswordReset(data)

    if (!success) throw new Error('パスワードリセットの確認に失敗しました')
    showSuccess(
      'パスワードが正常にリセットされました。新しいパスワードでログインしてください。'
    )
    await navigateTo('/login')
  } catch (error) {
    const errorMessage = formatCognitoError(error as Error)
    confirmError.value = errorMessage
    showError(errorMessage)

    // 試行回数超過の場合は最初からやり直し
    if (
      error instanceof Error &&
      error.name === 'TooManyFailedAttemptsException'
    ) {
      clearPasswordReset()
    }
  } finally {
    confirmLoading.value = false
  }
}

// キャンセル処理
const handleCancel = () => {
  clearPasswordReset()
  navigateTo('/login')
}

// 新しい確認コードの送信
const handleResendCode = async () => {
  if (!authStore.resetUsername) return
  await handlePasswordResetRequest({ username: authStore.resetUsername })
}

// ページタイトル設定
useHead({
  title: 'パスワードリセット - MTI社内管理システム',
  meta: [
    {
      name: 'description',
      content: 'MTI社内管理システムのパスワードリセットページです。',
    },
  ],
})
</script>

<template>
  <v-app>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4" xl="3">
        <!-- 確認コード入力段階 -->
        <div v-if="hasPasswordReset">
          <ContainersAuthResetConfirm
            v-model:is-loading="confirmLoading"
            v-model:error="confirmError"
            :destination="resetCodeDeliveryDestination"
            :username="authStore.resetUsername"
            @submit="handlePasswordResetConfirm"
            @cancel="handleCancel"
            @resend-code="handleResendCode"
          />
        </div>

        <!-- メールアドレス入力段階 -->
        <div v-else>
          <ContainersAuthResetRequest
            v-model:is-loading="requestLoading"
            v-model:error="requestError"
            @submit="handlePasswordResetRequest"
            @cancel="handleCancel"
          />
        </div>
      </v-col>
    </v-row>
  </v-app>
</template>
