<script setup lang="ts">
import { useAuthValidation } from '~/composables/auth/use-auth-validation'

type Emits = {
  submit: [data: { username: string; password: string }]
  forgotPassword: []
}

const emit = defineEmits<Emits>()

const showPassword = ref<boolean>(false)
const email = ref<string>('')
const password = ref<string>('')

const isLoading = defineModel<boolean>('isLoading', { default: false })
const error = defineModel<string | null>('error', { default: null })

const { emailRules, basicPasswordRules: passwordRules } = useAuthValidation()

// バリデーション状態の計算
const isFormValid = computed(() => {
  const isEmailValid = emailRules.every((rule) => rule(email.value) === true)
  const isPasswordValid = passwordRules.every(
    (rule) => rule(password.value) === true
  )

  return isEmailValid && isPasswordValid
})

const handleSubmit = () => {
  // バリデーションチェック
  if (!isFormValid.value) return

  emit('submit', {
    username: email.value,
    password: password.value,
  })
}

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
