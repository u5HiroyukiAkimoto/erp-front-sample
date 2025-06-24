<script setup lang="ts">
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

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore

const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const { id } = route.params

onMounted(async () => {
  resetForm()
  fetching.value = true
  await fetchData()
  await fetchOrderList()
  await fetchSupplierList()
  fetching.value = false
})

const orderStore = useOrderStore()
const { fetchOrders } = orderStore
const fetching = ref(false)
const fetchOrderList = async () => {
  const departmentId = 1 // FIXME:仮の部署ID、必要に応じて変更
  try {
    await fetchOrders(departmentId)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}
const fetchSupplierList = async () => {
  try {
    await fetchSuppliers()
  } catch (err) {
    handleApiError(err, '取引先データの取得に失敗しました。')
  }
}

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
    handleApiError(err, '出金データの取得に失敗しました。')
    resetForm()
    navigateTo('/transactions')
  }
  isSubmitting.value = false
}

const onSubmit = async () => {
  if (isSubmitting.value) return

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

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <v-overlay
    v-model="apiFetching"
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
