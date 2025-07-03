<script setup lang="ts">
type Emits = {
  submit: [data: { username: string }]
  cancel: []
}

const emit = defineEmits<Emits>()

const email = ref<string>('')

const isLoading = defineModel<boolean>('isLoading', { default: false })
const error = defineModel<string | null>('error', { default: null })

const { emailRules } = useAuthValidation()

// バリデーション状態の計算
const isFormValid = computed(() => {
  const isEmailValid = emailRules.every((rule) => rule(email.value) === true)
  return isEmailValid
})

const handleSubmit = () => {
  // バリデーションチェック
  if (!isFormValid.value) return

  emit('submit', {
    username: email.value,
  })
}

const handleClearError = () => {
  error.value = null
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<template>
  <UiAuthResetRequest
    v-model:email="email"
    :is-loading="isLoading"
    :error="error"
    :is-form-valid="isFormValid"
    :email-rules="emailRules"
    @submit="handleSubmit"
    @clear-error="handleClearError"
    @cancel="handleCancel"
  />
</template>
