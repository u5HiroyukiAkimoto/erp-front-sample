<script setup lang="ts">
type Props = {
  // propsからisLoadingとerrorを削除
}

type Emits = {
  submit: [data: { username: string; password: string }]
  forgotPassword: []
}

defineProps<Props>()
const emit = defineEmits<Emits>()

// リアクティブデータ（状態管理）
const showPassword = ref<boolean>(false)
const email = ref<string>('')
const password = ref<string>('')

// defineModelで親コンポーネントとの双方向バインディング
const isLoading = defineModel<boolean>('isLoading', { default: false })
const error = defineModel<string | null>('error', { default: null })

// バリデーションルール（ビジネスロジック）
const emailRules = [
  (v: string) => !!v || 'メールアドレスは必須です',
  (v: string) =>
    /.+@.+\..+/.test(v) || '有効なメールアドレスを入力してください',
]

const passwordRules = [
  (v: string) => !!v || 'パスワードは必須です',
  (v: string) =>
    (v && v.length >= 6) || 'パスワードは6文字以上で入力してください',
]

// バリデーション状態の計算
const isFormValid = computed(() => {
  const isEmailValid = emailRules.every((rule) => rule(email.value) === true)
  const isPasswordValid = passwordRules.every(
    (rule) => rule(password.value) === true
  )

  return isEmailValid && isPasswordValid
})

// ログイン処理（ビジネスロジック）
const handleSubmit = () => {
  // バリデーションチェック
  if (!isFormValid.value) return

  emit('submit', {
    username: email.value,
    password: password.value,
  })
}

// エラークリア処理
const handleClearError = () => {
  error.value = null
}

// パスワードを忘れた処理
const handleForgotPassword = () => {
  emit('forgotPassword')
}
</script>

<template>
  <UiAuthLoginForm
    v-model:show-password="showPassword"
    v-model:email="email"
    v-model:password="password"
    :is-loading="isLoading"
    :error="error"
    :is-form-valid="isFormValid"
    :email-rules="emailRules"
    :password-rules="passwordRules"
    @submit="handleSubmit"
    @clear-error="handleClearError"
    @forgot-password="handleForgotPassword"
  />
</template>
