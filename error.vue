<script setup lang="ts">
import type { NuxtError } from '#app'

// エラー情報を受け取る
const props = defineProps<{
  error: NuxtError
}>()

// エラーメッセージの設定
const errorMessage = computed(() => {
  switch (props.error.statusCode) {
    case 404:
      return 'ページが見つかりません'
    case 403:
      return 'アクセスが拒否されました'
    case 500:
      return 'サーバーエラーが発生しました'
    default:
      return 'エラーが発生しました'
  }
})

// エラー詳細説明
const errorDescription = computed(() => {
  switch (props.error.statusCode) {
    case 404:
      return 'お探しのページは削除されたか、URLが間違っている可能性があります。'
    case 403:
      return 'このページにアクセスする権限がありません。'
    case 500:
      return 'サーバーで問題が発生しました。しばらく時間をおいてから再度お試しください。'
    default:
      return '予期しないエラーが発生しました。'
  }
})

// ページタイトルの設定
useHead({
  title: `${props.error.statusCode} - ${errorMessage.value}`,
})

// ホームページに戻る
const goHome = () => {
  navigateTo('/')
}

// 前のページに戻る
const goBack = () => {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    navigateTo('/')
  }
}
</script>

<template>
  <v-container>
    <v-row align="center" justify="center">
      <v-col cols="12" md="6" class="text-center">
        <div class="mb-8">
          <v-icon size="120" color="error"> mdi-alert-circle-outline </v-icon>
        </div>

        <h1 class="mb-4 font-bold">
          {{ error.statusCode }}
        </h1>

        <h2 class="mb-6">
          {{ errorMessage }}
        </h2>

        <p class="mb-8">
          {{ errorDescription }}
        </p>

        <div class="flex justify-center">
          <v-btn
            color="primary"
            class="mr-4"
            @click="goHome"
          >
            <v-icon left>mdi-home</v-icon>
            ホームに戻る
          </v-btn>

          <v-btn
            color="primaryDark"
            variant="outlined"
            @click="goBack"
          >
            <v-icon left>mdi-arrow-left</v-icon>
            前のページに戻る
          </v-btn>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
