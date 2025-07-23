<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '入金の編集',
      to: '',
    },
  ],
})
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const creditStore = useCreditStore()
const { resetForm, getCreditData, putCreditData } = creditStore

const route = useRoute()
const { id } = route.params

const orderStore = useOrderStore()
const { fetchOrders } = orderStore

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore

const { handleApiError } = useApiErrorHandling()

const fetching = ref(false)
onMounted(async () => {
  resetForm()
  fetching.value = true
  await Promise.all([fetchData(), fetchOrderList(), fetchSupplierList()])
  fetching.value = false
})

const fetchOrderList = async () => {
  try {
    await fetchOrders()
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
    showError('入金データのIDが見つかりません。')
    return
  }
  try {
    await getCreditData(id)
  } catch (err) {
    handleApiError(err, '入金データの取得に失敗しました。')
    resetForm()
    navigateTo('/transactions')
  }
}

const onSubmit = async () => {
  if (isSubmitting.value) return

  if (!id || typeof id !== 'string') {
    handleApiError(new Error('入金データのIDが見つかりません。'))
    return
  }

  try {
    isSubmitting.value = true
    await putCreditData(id)
    showSuccess('入金データを更新しました')
    navigateTo('/transactions')
  } catch (err) {
    handleApiError(err, '入金データの更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}

const router = useRouter()
const safeBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />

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

      <ContainersTransactionsCreditForm
        :is-editable="true"
        @submit="onSubmit"
      />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" @click="safeBack()">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      戻る
    </v-btn>
  </div>
</template>
