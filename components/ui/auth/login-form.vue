<script setup lang="ts">
import { NuxtLink } from '#components'

type Props = {
  isLoading?: boolean
  error?: string | null
  isFormValid: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  emailRules: readonly any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  passwordRules: readonly any[]
}

type Emits = {
  submit: []
  clearError: []
  forgotPassword: []
}

defineProps<Props>()
const emit = defineEmits<Emits>()

// defineModelを使用して双方向バインディングを簡潔に
const showPassword = defineModel<boolean>('showPassword', { default: false })
const email = defineModel<string>('email', { default: '' })
const password = defineModel<string>('password', { default: '' })
</script>

<template>
  <v-card class="mx-auto elevation-8 rounded-lg" max-width="400" outlined>
    <v-card-text class="pa-8">
      <!-- ロゴ -->
      <div class="text-center mb-8">
        <v-img
          alt="MTI"
          src="/assets/images/logo.svg"
          class="mx-auto mb-4"
          :width="100"
        />
        <h1 class="text-xl font-bold text-gray-800 mb-2">社内管理システム</h1>
        <p class="text-gray-600 text-sm">
          システムを利用するにはMTI経理補助システムに<br />
          ログインしてください。
        </p>
      </div>

      <!-- エラー表示 -->
      <v-alert
        v-if="error"
        type="error"
        outlined
        class="mb-4"
        dismissible
        @click:close="emit('clearError')"
      >
        {{ error }}
      </v-alert>

      <!-- ログインフォーム -->
      <v-form lazy-validation @submit.prevent="emit('submit')">
        <!-- メールアドレス入力 -->
        <v-text-field
          v-model="email"
          :rules="emailRules"
          label="メールアドレスを入力"
          type="email"
          outlined
          dense
          class="mb-4"
          color="blue"
          prepend-inner-icon="mdi-email-outline"
          required
        />

        <!-- パスワード入力 -->
        <v-text-field
          v-model="password"
          :rules="passwordRules"
          :type="showPassword ? 'text' : 'password'"
          label="パスワードを入力"
          outlined
          dense
          class="mb-4"
          color="blue"
          prepend-inner-icon="mdi-lock-outline"
          :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
          required
          @click:append="showPassword = !showPassword"
        />

        <!-- パスワードを忘れた方へのリンク -->
        <div class="text-center mb-6">
          <p>
            パスワードを忘れた方は
            <NuxtLink
              href="#"
              class="text-blue-500 text-sm hover:underline"
              @click.prevent="emit('forgotPassword')"
            >
              こちら
            </NuxtLink>
          </p>
        </div>

        <!-- ログインボタン -->
        <v-btn
          :disabled="!isFormValid || isLoading"
          :loading="isLoading"
          type="submit"
          color="primaryDark"
          block
          large
          class="text-white font-bold py-3 rounded-full"
        >
          ログイン
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>
