<script setup lang="ts">
type Props = {
  challengeName: string
  isLoading?: boolean
  title: string
  description: string
  isFormValid: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  newPasswordRules: readonly any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  confirmPasswordRules: readonly any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  nameRules: readonly any[]
}

type Emits = {
  submit: []
  cancel: []
}

defineProps<Props>()
const emit = defineEmits<Emits>()

// defineModelを使用して双方向バインディングを簡潔に
const showPassword = defineModel<boolean>('showPassword', { default: false })
const showConfirmPassword = defineModel<boolean>('showConfirmPassword', {
  default: false,
})
const newPassword = defineModel<string>('newPassword', { default: '' })
const confirmPassword = defineModel<string>('confirmPassword', { default: '' })
const name = defineModel<string>('name', { default: '' })
</script>

<template>
  <v-card class="mx-auto elevation-8 rounded-lg" max-width="500" outlined>
    <v-card-text class="pa-8">
      <!-- タイトル -->
      <div class="text-center mb-6">
        <v-icon color="orange" size="48" class="mb-4">mdi-lock-reset</v-icon>
        <h1 class="text-xl font-bold text-gray-800 mb-2">
          {{ title }}
        </h1>
        <p class="text-gray-600 text-sm mb-4">
          {{ description }}
        </p>

        <!-- パスワード要件 -->
        <v-alert type="info" outlined class="text-left mb-4">
          <div class="text-sm">
            <strong>パスワード要件:</strong><br />
            • 8文字以上<br />
            • 大文字を含む<br />
            • 小文字を含む<br />
            • 数字を含む<br />
            • 記号を含む
          </div>
        </v-alert>
      </div>

      <!-- 新しいパスワード設定フォーム -->
      <v-form lazy-validation @submit.prevent="emit('submit')">
        <!-- 名前入力（初回ログイン時） -->
        <v-text-field
          v-if="challengeName === 'NEW_PASSWORD_REQUIRED'"
          v-model="name"
          :rules="nameRules"
          label="氏名を入力"
          outlined
          dense
          class="mb-4"
          color="blue"
          prepend-inner-icon="mdi-account-outline"
          required
        />

        <!-- メールアドレス表示（初回ログイン時は変更不可） -->
        <v-alert
          v-if="challengeName === 'NEW_PASSWORD_REQUIRED'"
          type="info"
          outlined
          class="mb-4 text-left"
        >
          <div class="text-sm">
            <strong>登録済みメールアドレス:</strong><br />
            ログイン時に使用したメールアドレスがそのまま使用されます。
          </div>
        </v-alert>

        <!-- 新しいパスワード入力 -->
        <v-text-field
          v-model="newPassword"
          :rules="newPasswordRules"
          :type="showPassword ? 'text' : 'password'"
          label="新しいパスワードを入力"
          outlined
          dense
          class="mb-4"
          color="blue"
          prepend-inner-icon="mdi-lock-outline"
          :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
          required
          @click:append="showPassword = !showPassword"
        />

        <!-- パスワード確認入力 -->
        <v-text-field
          v-model="confirmPassword"
          :rules="confirmPasswordRules"
          :type="showConfirmPassword ? 'text' : 'password'"
          label="パスワードを再入力"
          outlined
          dense
          class="mb-6"
          color="blue"
          prepend-inner-icon="mdi-lock-check-outline"
          :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
          required
          @click:append="showConfirmPassword = !showConfirmPassword"
        />

        <!-- ボタン -->
        <div class="d-flex gap-4">
          <v-btn color="grey" outlined @click="emit('cancel')">
            キャンセル
          </v-btn>
          <v-btn
            :disabled="!isFormValid || isLoading"
            :loading="isLoading"
            type="submit"
            color="primaryDark"
            class="text-white font-bold flex-grow-1"
          >
            パスワードを設定
          </v-btn>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>
