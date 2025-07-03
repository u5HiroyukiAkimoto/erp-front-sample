<script setup lang="ts">
type Props = {
  destination?: string | null
  isLoading: boolean
  error: string | null
  isFormValid: boolean
  // eslint-disable-next-line no-unused-vars
  codeRules: Array<(_: string) => true | string>
  // eslint-disable-next-line no-unused-vars
  passwordRules: Array<(_: string) => true | string>
  // eslint-disable-next-line no-unused-vars
  confirmPasswordRules: Array<(_: string) => true | string>
}

type Emits = {
  submit: []
  clearError: []
  cancel: []
  resendCode: []
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const confirmationCode = defineModel<string>('confirmationCode', {
  default: '',
})
const newPassword = defineModel<string>('newPassword', { default: '' })
const confirmPassword = defineModel<string>('confirmPassword', { default: '' })
const showPassword = defineModel<boolean>('showPassword', { default: false })
const showConfirmPassword = defineModel<boolean>('showConfirmPassword', {
  default: false,
})

const handleSubmit = () => {
  emit('submit')
}

const handleClearError = () => {
  emit('clearError')
}

const handleCancel = () => {
  emit('cancel')
}

const handleResendCode = () => {
  emit('resendCode')
}
</script>

<template>
  <v-card class="mx-auto" max-width="450" elevation="8">
    <v-card-title class="text-center">
      <v-icon icon="mdi-lock-reset" class="me-2" color="primary" />
      パスワードリセット
    </v-card-title>

    <v-card-subtitle class="text-center">
      <div v-if="destination">
        確認コードを {{ destination }} に送信しました
      </div>
      <div v-else>確認コードを送信しました</div>
      <div class="text-caption mt-1">
        確認コードと新しいパスワードを入力してください
      </div>
    </v-card-subtitle>

    <v-card-text>
      <!-- エラーメッセージ -->
      <v-alert
        v-if="error"
        type="error"
        variant="tonal"
        closable
        class="mb-4"
        @click:close="handleClearError"
      >
        {{ error }}
      </v-alert>

      <v-form @submit.prevent="handleSubmit">
        <!-- 確認コード -->
        <v-text-field
          v-model="confirmationCode"
          label="確認コード"
          type="text"
          variant="outlined"
          density="comfortable"
          prepend-inner-icon="mdi-shield-key"
          :rules="codeRules"
          :loading="isLoading"
          class="mb-3"
          autocomplete="one-time-code"
          inputmode="numeric"
        />

        <!-- 新しいパスワード -->
        <v-text-field
          v-model="newPassword"
          label="新しいパスワード"
          :type="showPassword ? 'text' : 'password'"
          variant="outlined"
          density="comfortable"
          prepend-inner-icon="mdi-lock"
          :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
          :rules="passwordRules"
          :loading="isLoading"
          class="mb-3"
          autocomplete="new-password"
          @click:append-inner="showPassword = !showPassword"
        />

        <!-- パスワード確認 -->
        <v-text-field
          v-model="confirmPassword"
          label="パスワード（確認）"
          :type="showConfirmPassword ? 'text' : 'password'"
          variant="outlined"
          density="comfortable"
          prepend-inner-icon="mdi-lock-check"
          :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
          :rules="confirmPasswordRules"
          :loading="isLoading"
          class="mb-3"
          autocomplete="new-password"
          @click:append-inner="showConfirmPassword = !showConfirmPassword"
        />

        <!-- パスワード要件 -->
        <v-card variant="outlined" color="info" class="mb-4 pa-3">
          <v-card-title class="text-body-2 pa-0 mb-2">
            <v-icon icon="mdi-information" size="small" class="me-1" />
            パスワード要件
          </v-card-title>
          <v-list density="compact" class="pa-0">
            <v-list-item class="pa-0 text-caption"> • 8文字以上 </v-list-item>
            <v-list-item class="pa-0 text-caption">
              • 大文字・小文字・数字・記号を含む
            </v-list-item>
          </v-list>
        </v-card>

        <v-row no-gutters class="mt-4">
          <v-col cols="6" class="pe-2">
            <v-btn
              variant="outlined"
              color="grey"
              block
              :disabled="isLoading"
              @click="handleCancel"
            >
              キャンセル
            </v-btn>
          </v-col>
          <v-col cols="6" class="ps-2">
            <v-btn
              type="submit"
              color="primary"
              block
              :disabled="!isFormValid || isLoading"
              :loading="isLoading"
            >
              パスワードリセット
            </v-btn>
          </v-col>
        </v-row>
      </v-form>

      <!-- 確認コード再送信 -->
      <div class="text-center mt-4">
        <v-btn
          variant="text"
          color="primary"
          size="small"
          :disabled="isLoading"
          @click="handleResendCode"
        >
          確認コードを再送信
        </v-btn>
      </div>

      <div class="text-center mt-2">
        <v-btn
          variant="text"
          color="primary"
          size="small"
          to="/login"
          :disabled="isLoading"
        >
          ログイン画面に戻る
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>
