<script setup lang="ts">
import type { GetCreditApiResponse } from '@/stores/transactions/types/api'
import type {
  ReceivedAmountsSummary,
  ReceivedAmountsProps,
} from '@/components/containers/reports/edit/types/received-amounts'

withDefaults(defineProps<ReceivedAmountsProps>(), {
  loading: false,
})

const route = useRoute()
const orderId = route.params.order_id as string

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const { get } = useAuthenticatedFetch()

// 工事に関連する入金データ
const creditTransactions = ref<GetCreditApiResponse[]>([])
const dataLoading = ref(false)

// 工事に関連する入金データを取得
const fetchCreditsByOrderId = async (orderId: string) => {
  try {
    creditTransactions.value = await get<GetCreditApiResponse[]>(
      '/v1/credits',
      {
        params: {
          'order-id': orderId,
        },
      }
    )
  } catch (error) {
    console.error('入金データの取得に失敗しました:', error)
    throw error
  }
}

// 未成受入金受領済み金額を計算（着手金+未成受入相当額）
const receivedAmountsSummary = computed((): ReceivedAmountsSummary => {
  const summary: ReceivedAmountsSummary = {
    totalReceivedAmount: 0, // 総受領済み金額
    detailedBreakdown: [],
  }

  if (!creditTransactions.value.length) return summary

  const sortedCredits = [...creditTransactions.value].sort(
    (a, b) =>
      new Date(a.credit_date).getTime() - new Date(b.credit_date).getTime()
  )

  sortedCredits.forEach((credit, index) => {
    const isFirstPayment = index === 0
    const wipReceivedWithTax = credit.interim_wip_received_with_tax || 0
    const wipReceivedPreTax = credit.interim_wip_received_pre_tax || 0
    const totalCreditAmount = credit.amount_with_tax || 0

    let advanceAmount = 0
    let effectiveWipWithTax = wipReceivedWithTax
    let effectiveWipPreTax = wipReceivedPreTax

    if (isFirstPayment) {
      if (wipReceivedWithTax > 0) {
        advanceAmount = 0
      } else {
        advanceAmount = totalCreditAmount
        effectiveWipWithTax = 0
        effectiveWipPreTax = 0
      }
    }

    summary.detailedBreakdown.push({
      id: credit.id,
      creditDate: credit.credit_date,
      supplierName: credit.supplier_name,
      advanceAmount,
      wipReceivedWithTax: effectiveWipWithTax,
      wipReceivedPreTax: effectiveWipPreTax,
      isAdvancePayment: advanceAmount > 0,
    })

    summary.totalReceivedAmount += advanceAmount + effectiveWipWithTax
  })

  return summary
})

// データ取得
const fetchReceivedAmounts = async () => {
  dataLoading.value = true
  try {
    await fetchCreditsByOrderId(orderId)
  } catch (error) {
    console.error('受領済み金額データの取得に失敗:', error)
    showError('受領済み金額データの取得に失敗しました', 5000)
  } finally {
    dataLoading.value = false
  }
}

onMounted(async () => {
  await fetchReceivedAmounts()
})
</script>

<template>
  <UiReportsEditReceivedAmounts
    :summary="receivedAmountsSummary"
    :loading="loading || dataLoading"
  />
</template>
