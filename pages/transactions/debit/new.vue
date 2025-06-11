<script setup lang="ts">
import type { ApiErrorResponse } from '@/components/containers/transactions/types/api'

definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '出金の新規登録',
      to: '',
    },
  ],
})

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const debitStore = useDebitStore()
const { resetForm, postDebitData } = debitStore

// フォームデータの初期値設定とリセット
onMounted(() => {
  resetForm()
})

const isSubmitting = ref(false)
const onSubmit = async () => {
  try {
    isSubmitting.value = true

    await postDebitData()

    showSuccess('出金データを新規登録しました')
    navigateTo('/transactions')
  } catch (err) {
    const error = err as ApiErrorResponse
    console.error('API Error:', error)
    const errorMessage = error.message || '不明なエラーが発生しました'
    showError(`${errorMessage} エラーコード: ${error.meta}`)
  }

  isSubmitting.value = false
}
</script>

<template>
  <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay>

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          登録データ詳細
        </span>
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersTransactionsDebitForm :is-editable="true" @submit="onSubmit" />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/transactions">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
