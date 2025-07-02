<script setup lang="ts">
type Props = {
  challengeName: string
  isLoading?: boolean
}

type Emits = {
  submit: [
    data: { newPassword: string; userAttributes?: Record<string, string> }
  ]
  cancel: []
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// リアクティブデータ（状態管理）
const showPassword = ref<boolean>(false)
const showConfirmPassword = ref<boolean>(false)
const newPassword = ref<string>('')
const confirmPassword = ref<string>('')
const name = ref<string>('')

// バリデーションルール（ビジネスロジック）
const newPasswordRules = [
  (v: string) => !!v || '新しいパスワードは必須です',
  (v: string) =>
    (v && v.length >= 8) || 'パスワードは8文字以上で入力してください',
  (v: string) => /[A-Z]/.test(v) || 'パスワードには大文字を含む必要があります',
  (v: string) => /[a-z]/.test(v) || 'パスワードには小文字を含む必要があります',
  (v: string) => /[0-9]/.test(v) || 'パスワードには数字を含む必要があります',
  (v: string) =>
    /[^A-Za-z0-9]/.test(v) || 'パスワードには記号を含む必要があります',
]

// パスワード確認のバリデーションルール（リアクティブに依存）
const confirmPasswordRules = computed(() => [
  (v: string) => !!v || 'パスワード確認は必須です',
  (v: string) => v === newPassword.value || 'パスワードが一致しません',
])

const nameRules = [
  (v: string) => !!v || '名前は必須です',
  (v: string) => (v && v.length >= 2) || '名前は2文字以上で入力してください',
]

// チャレンジタイプに応じたタイトルを取得（ビジネスロジック）
const title = computed(() => {
  if (props.challengeName === 'NEW_PASSWORD_REQUIRED') {
    return '初回ログイン - 新しいパスワードを設定してください'
  }
  return 'パスワード設定'
})

// チャレンジタイプに応じた説明を取得（ビジネスロジック）
const description = computed(() => {
  if (props.challengeName === 'NEW_PASSWORD_REQUIRED') {
    return '初回ログインのため、新しいパスワードを設定する必要があります。パスワードは以下の要件を満たしている必要があります。'
  }
  return 'パスワードを設定してください。'
})

// パスワード設定処理（ビジネスロジック）
const handleSubmit = async () => {
  try {
    // バリデーションチェック
    const isNewPasswordValid = newPasswordRules.every(
      (rule) => rule(newPassword.value) === true
    )
    const isConfirmPasswordValid = confirmPasswordRules.value.every(
      (rule) => rule(confirmPassword.value) === true
    )
    const isNameValid =
      props.challengeName === 'NEW_PASSWORD_REQUIRED'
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
  } catch (error) {
    console.error('パスワード設定エラー:', error)
  }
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
    props.challengeName === 'NEW_PASSWORD_REQUIRED'
      ? nameRules.every((rule) => rule(name.value) === true)
      : true

  return isNewPasswordValid && isConfirmPasswordValid && isNameValid
})

// キャンセル処理（ビジネスロジック）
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
    :challenge-name="challengeName"
    :is-loading="isLoading"
    :is-form-valid="valid"
    :title="title"
    :description="description"
    :new-password-rules="newPasswordRules"
    :confirm-password-rules="confirmPasswordRules"
    :name-rules="nameRules"
    @submit="handleSubmit"
    @cancel="handleCancel"
  />
</template>
