<script setup lang="ts">
definePageMeta({
  // layout/loginを使う
  layout: 'login',
})

// リアクティブデータ
const valid = ref<boolean>(false)
const loading = ref<boolean>(false)
const showPassword = ref<boolean>(false)
const email = ref<string>('')
const password = ref<string>('')

// フォームの参照
const form = ref<HTMLFormElement | null>(null)

// バリデーションルール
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

// ログイン処理
const login = async () => {
  try {
    loading.value = true

    // フォームのバリデーション
    if (!form.value) return
    const { valid: isValid } = await form.value.validate()

    if (!isValid) {
      loading.value = false
      return
    }

    // TODO: 実際のログイン処理を実装
    // 現在は3秒待機してシミュレート
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // ログイン成功時の処理
    console.log('ログイン情報:', {
      email: email.value,
      password: password.value,
    })

    // メインページへリダイレクト
    await navigateTo('/')
  } catch (error) {
    console.error('ログインエラー:', error)
    // エラーハンドリング（スナックバーなどで表示）
  } finally {
    loading.value = false
  }
}

// パスワードを忘れた場合の処理
const forgotPassword = () => {
  // TODO: パスワードリセット処理を実装
  console.log('パスワードリセット処理')
}

// ページタイトル設定
useHead({
  title: 'ログイン - MTI社内管理システム',
  meta: [
    {
      name: 'description',
      content: 'MTI社内管理システムにログインしてください。',
    },
  ],
})
</script>

<template>
  <v-app>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4" xl="3">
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
              <h1 class="text-xl font-bold text-gray-800 mb-2">
                社内管理システム
              </h1>
              <p class="text-gray-600 text-sm">
                システムを利用するにはMTI経理補助システムに<br />
                ログインしてください。
              </p>
            </div>

            <!-- ログインフォーム -->
            <v-form
              ref="form"
              v-model="valid"
              lazy-validation
              @submit.prevent="login"
            >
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
                  <a
                    href="#"
                    class="text-blue-500 text-sm hover:underline"
                    @click.prevent="forgotPassword"
                  >
                    こちら
                  </a>
                </p>
              </div>

              <!-- ログインボタン -->
              <v-btn
                :disabled="!valid || loading"
                :loading="loading"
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
      </v-col>
    </v-row>
  </v-app>
</template>
