<script setup lang="ts">
interface Props {
  challengeName: string
  isLoading?: boolean
}

interface Emits {
  submit: [
    data: { newPassword: string; userAttributes?: Record<string, string> }
  ]
  cancel: []
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// リアクティブデータ
const valid = ref<boolean>(false)
const showPassword = ref<boolean>(false)
const showConfirmPassword = ref<boolean>(false)
const newPassword = ref<string>('')
const confirmPassword = ref<string>('')
const name = ref<string>('')
const email = ref<string>('')

// フォームの参照
const form = ref<HTMLFormElement | null>(null)

// バリデーションルール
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

const confirmPasswordRules = [
  (v: string) => !!v || 'パスワード確認は必須です',
  (v: string) => v === newPassword.value || 'パスワードが一致しません',
]

const nameRules = [
  (v: string) => !!v || '名前は必須です',
  (v: string) => (v && v.length >= 2) || '名前は2文字以上で入力してください',
]

const emailRules = [
  (v: string) => !!v || 'メールアドレスは必須です',
  (v: string) =>
    /.+@.+\..+/.test(v) || '有効なメールアドレスを入力してください',
]

// パスワード設定処理
const setNewPassword = async () => {
  try {
    // フォームのバリデーション
    if (!form.value) return
    const { valid: isValid } = await form.value.validate()

    if (!isValid) return

    const userAttributes: Record<string, string> = {}
    if (name.value) userAttributes.name = name.value
    if (email.value) userAttributes.email = email.value

    emit('submit', {
      newPassword: newPassword.value,
      userAttributes:
        Object.keys(userAttributes).length > 0 ? userAttributes : undefined,
    })
  } catch (error) {
    console.error('パスワード設定エラー:', error)
  }
}

// キャンセル処理
const cancel = () => {
  emit('cancel')
}

// チャレンジタイプに応じたタイトルを取得
const getTitle = () => {
  if (props.challengeName === 'NEW_PASSWORD_REQUIRED') {
    return '初回ログイン - 新しいパスワードを設定してください'
  }
  return 'パスワード設定'
}

// チャレンジタイプに応じた説明を取得
const getDescription = () => {
  if (props.challengeName === 'NEW_PASSWORD_REQUIRED') {
    return '初回ログインのため、新しいパスワードを設定する必要があります。パスワードは以下の要件を満たしている必要があります。'
  }
  return 'パスワードを設定してください。'
}
</script>

<template>
  <v-card class="mx-auto elevation-8 rounded-lg" max-width="500" outlined>
    <v-card-text class="pa-8">
      <!-- タイトル -->
      <div class="text-center mb-6">
        <v-icon color="orange" size="48" class="mb-4">mdi-lock-reset</v-icon>
        <h1 class="text-xl font-bold text-gray-800 mb-2">
          {{ getTitle() }}
        </h1>
        <p class="text-gray-600 text-sm mb-4">
          {{ getDescription() }}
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
      <v-form
        ref="form"
        v-model="valid"
        lazy-validation
        @submit.prevent="setNewPassword"
      >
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

        <!-- メールアドレス入力（初回ログイン時） -->
        <v-text-field
          v-if="challengeName === 'NEW_PASSWORD_REQUIRED'"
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
          <v-btn color="grey" outlined @click="cancel"> キャンセル </v-btn>
          <v-btn
            :disabled="!valid || isLoading"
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
