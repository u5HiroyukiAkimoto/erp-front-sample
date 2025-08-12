<script setup lang="ts">
type Props = {
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const route = useRoute()
const orderId = route.params.order_id as string

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

// Store
const receivedAmountsStore = useReportReceivedAmountsStore()
const { receivedAmountsSummary } = storeToRefs(receivedAmountsStore)
const { fetchCreditsByOrderId, resetStore } = receivedAmountsStore

// データ取得
const fetchReceivedAmounts = async () => {
  try {
    await fetchCreditsByOrderId(orderId)
  } catch (error) {
    console.error('受領済み金額データの取得に失敗:', error)
    showError('受領済み金額データの取得に失敗しました', 5000)
  }
}

// 初期化
onMounted(async () => {
  await fetchReceivedAmounts()
})

onUnmounted(() => {
  resetStore()
})
</script>

<template>
  <UiReportsEditReceivedAmounts
    :summary="receivedAmountsSummary"
    :loading="loading"
  />
</template>
