<script setup lang="ts">
type Props = {
  isLoading: boolean
  error: string | null
  isFormValid: boolean
  // eslint-disable-next-line no-unused-vars
  emailRules: Array<(value: string) => true | string>
}

type Emits = {
  submit: []
  clearError: []
  cancel: []
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const email = defineModel<string>('email', { default: '' })

const handleSubmit = () => {
  emit('submit')
}

const handleClearError = () => {
  emit('clearError')
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<template>
  <v-card class="mx-auto" max-width="400" elevation="8">
    <v-card-title class="text-center">
      <v-icon icon="mdi-lock-reset" class="me-2" color="primary" />
      パスワードリセット
    </v-card-title>

    <v-card-subtitle class="text-center">
      メールアドレスを入力してください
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
        <v-text-field
          v-model="email"
          label="メールアドレス"
          type="email"
          variant="outlined"
          density="comfortable"
          prepend-inner-icon="mdi-email"
          :rules="emailRules"
          :loading="isLoading"
          class="mb-3"
          autocomplete="email"
        />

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
              送信
            </v-btn>
          </v-col>
        </v-row>
      </v-form>

      <div class="text-center mt-4">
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
