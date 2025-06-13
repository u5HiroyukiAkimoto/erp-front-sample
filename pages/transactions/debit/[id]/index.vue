<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '出金の詳細',
      to: '',
    },
  ],
})

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const debitStore = useDebitStore()
const { resetForm, getDebitData, deleteDebitData } = debitStore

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
    showError('出金データのIDが見つかりません。')
    return
  }

  isSubmitting.value = true
  try {
    await getDebitData(id)
  } catch (err) {
    handleApiError(err, '出金データの取得に失敗しました。')
    resetForm()
    navigateTo('/transactions')
  } finally {
    isSubmitting.value = false
  }
}

const onClickDelete = async () => {
  if (isSubmitting.value) return
  if (!confirm('出金データを削除しますか？')) return

  if (!id || typeof id !== 'string') {
    showError('出金データのIDが見つかりません。')
    return
  }

  isSubmitting.value = true
  try {
    await deleteDebitData(id)
    showSuccess('出金データを削除しました。')
    navigateTo('/transactions')
  } catch (err) {
    handleApiError(err, '出金データの削除に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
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
      </v-card-title>

      <ContainersTransactionsDebitForm
        :is-editable="false"
        @delete="onClickDelete"
      />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/transactions">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
