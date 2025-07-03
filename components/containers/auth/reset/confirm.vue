<script setup lang="ts">
type Props = {
  destination?: string | null
  username?: string | null
}

type Emits = {
  submit: [
    data: { username: string; confirmationCode: string; newPassword: string }
  ]
  cancel: []
  resendCode: []
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const confirmationCode = ref<string>('')
const newPassword = ref<string>('')
const confirmPassword = ref<string>('')
const showPassword = ref<boolean>(false)
const showConfirmPassword = ref<boolean>(false)

const isLoading = defineModel<boolean>('isLoading', { default: false })
const error = defineModel<string | null>('error', { default: null })

const { codeRules, strongPasswordRules } = useAuthValidation()

// パスワード確認のバリデーション
const confirmPasswordRules = computed(() => [
  (v: string) => !!v || 'パスワード（確認）は必須です',
  (v: string) => v === newPassword.value || 'パスワードが一致しません',
])

// バリデーション状態の計算
const isFormValid = computed(() => {
  const isCodeValid = codeRules.every(
    (rule) => rule(confirmationCode.value) === true
  )
  const isPasswordValid = strongPasswordRules.every(
    (rule) => rule(newPassword.value) === true
  )
  const isConfirmPasswordValid = confirmPasswordRules.value.every(
    (rule) => rule(confirmPassword.value) === true
  )

  return isCodeValid && isPasswordValid && isConfirmPasswordValid
})

const handleSubmit = () => {
  // バリデーションチェック
  if (!isFormValid.value || !props.username) return

  emit('submit', {
    username: props.username,
    confirmationCode: confirmationCode.value,
    newPassword: newPassword.value,
  })
}

const handleClearError = () => {
  error.value = null
}

const handleCancel = () => {
  emit('cancel')
}

const handleResendCode = () => {
  emit('resendCode')
}
</script>

<template>
  <UiAuthResetConfirm
    v-model:confirmation-code="confirmationCode"
    v-model:new-password="newPassword"
    v-model:confirm-password="confirmPassword"
    v-model:show-password="showPassword"
    v-model:show-confirm-password="showConfirmPassword"
    :destination="destination"
    :is-loading="isLoading"
    :error="error"
    :is-form-valid="isFormValid"
    :code-rules="codeRules"
    :password-rules="strongPasswordRules"
    :confirm-password-rules="confirmPasswordRules"
    @submit="handleSubmit"
    @clear-error="handleClearError"
    @cancel="handleCancel"
    @resend-code="handleResendCode"
  />
</template>
