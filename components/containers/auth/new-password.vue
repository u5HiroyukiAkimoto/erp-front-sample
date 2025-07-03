<script setup lang="ts">
import { useAuthValidation } from '~/composables/auth/use-auth-validation'

type Emits = {
  submit: [
    data: { newPassword: string; userAttributes?: Record<string, string> }
  ]
  cancel: []
}

const emit = defineEmits<Emits>()

const authStore = useAuthStore()
const { challengeName } = storeToRefs(authStore)

const showPassword = ref<boolean>(false)
const showConfirmPassword = ref<boolean>(false)
const newPassword = ref<string>('')
const confirmPassword = ref<string>('')
const name = ref<string>('')

const isLoading = defineModel<boolean>('isLoading', { default: false })

const { newPasswordRules, nameRules, createConfirmPasswordRules } =
  useAuthValidation()

const confirmPasswordRules = createConfirmPasswordRules(newPassword)

const title = computed(() => {
  if (challengeName.value === 'NEW_PASSWORD_REQUIRED') {
    return '初回ログイン - 新しいパスワードを設定してください'
  }
  return 'パスワード設定'
})

const description = computed(() => {
  if (challengeName.value === 'NEW_PASSWORD_REQUIRED') {
    return '初回ログインのため、新しいパスワードを設定する必要があります。パスワードは以下の要件を満たしている必要があります。'
  }
  return 'パスワードを設定してください。'
})

const handleSubmit = () => {
  // バリデーションチェック
  const isNewPasswordValid = newPasswordRules.every(
    (rule) => rule(newPassword.value) === true
  )
  const isConfirmPasswordValid = confirmPasswordRules.value.every(
    (rule) => rule(confirmPassword.value) === true
  )
  const isNameValid =
    challengeName.value === 'NEW_PASSWORD_REQUIRED'
      ? nameRules.every((rule) => rule(name.value) === true)
      : true

  if (!isNewPasswordValid || !isConfirmPasswordValid || !isNameValid) {
    return
  }

  const userAttributes: Record<string, string> = {}
  if (name.value) userAttributes.name = name.value
  // emailは初回ログイン時に既に設定されているため送信しない
  emit('submit', {
    newPassword: newPassword.value,
    userAttributes:
      Object.keys(userAttributes).length > 0 ? userAttributes : undefined,
  })
}

// バリデーション状態の計算
const valid = computed(() => {
  const isNewPasswordValid = newPasswordRules.every(
    (rule) => rule(newPassword.value) === true
  )
  const isConfirmPasswordValid = confirmPasswordRules.value.every(
    (rule) => rule(confirmPassword.value) === true
  )
  const isNameValid =
    challengeName.value === 'NEW_PASSWORD_REQUIRED'
      ? nameRules.every((rule) => rule(name.value) === true)
      : true

  return isNewPasswordValid && isConfirmPasswordValid && isNameValid
})

const handleCancel = () => {
  emit('cancel')
}
</script>

<template>
  <UiAuthNewPassword
    v-model:show-password="showPassword"
    v-model:show-confirm-password="showConfirmPassword"
    v-model:new-password="newPassword"
    v-model:confirm-password="confirmPassword"
    v-model:name="name"
    :challenge-name="challengeName!"
    :is-loading
    :is-form-valid="valid"
    :title
    :description
    :new-password-rules
    :confirm-password-rules
    :name-rules="nameRules"
    @submit="handleSubmit"
    @cancel="handleCancel"
  />
</template>
