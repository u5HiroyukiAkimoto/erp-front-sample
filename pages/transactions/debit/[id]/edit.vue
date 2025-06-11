<script setup lang="ts">
import { useApiErrorHandling } from '@/composables/useApiErrorHandling'

definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '出金の編集',
      to: '',
    },
  ],
})

const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore

const debitStore = useDebitStore()
const { resetForm, getDebitData, putDebitData } = debitStore
const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const { id } = route.params

onMounted(async () => {
  resetForm()
  await fetchData()
})

const isSubmitting = ref(false)
const fetchData = async () => {
  if (!id || typeof id !== 'string') {
    handleApiError(new Error('出金データのIDが見つかりません。'))
    return
  }

  isSubmitting.value = true
  try {
    await getDebitData(id)
  } catch (err) {
    handleApiError(err, '出金データの取得に失敗しました。') // composable を使用してエラー処理
    resetForm() // エラー時にフォームをリセット
    navigateTo('/transactions')
  }
  isSubmitting.value = false
}

const onSubmit = async () => {
  console.log('====================')
  console.log('onSubmit called')
  console.log('====================')

  if (!id || typeof id !== 'string') {
    handleApiError(new Error('出金データのIDが見つかりません。'))
    return
  }

  try {
    isSubmitting.value = true
    await putDebitData(id)
    showSuccess('出金データを更新しました')
    navigateTo('/transactions')
  } catch (err) {
    handleApiError(err, '出金データの更新に失敗しました。') // composable を使用してエラー処理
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
