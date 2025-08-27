<script setup lang="ts">
import dayjs from 'dayjs'
import type {
  StockAllocationSummary,
  StockAllocationProps,
  StockAllocationItem,
} from '@/components/containers/reports/edit/types/stock-allocation'
import type { InventoryApiResponse } from '~/stores/inventory-withdrawals/types/api'

withDefaults(defineProps<StockAllocationProps>(), {
  loading: false,
})

const route = useRoute()
const orderId = route.params.order_id as string
const year = route.params.year as string
const month = route.params.month as string

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const { get } = useAuthenticatedFetch()

// 在庫引き充て処理のデータ
const stockAllocationItems = ref<StockAllocationItem[]>([])
const dataLoading = ref(false)

// 在庫引き充て処理データを取得
const fetchStockAllocationByOrderId = async (
  orderId: string,
  year: string,
  month: string
) => {
  try {
    const startDate = dayjs(`${year}-${month}-01`)
    const endDate = startDate.endOf('month')
    const params = {
      'order-id': orderId,
      'recording-start': startDate.format('YYYY-MM-DD'),
      'recording-end': endDate.format('YYYY-MM-DD'),
    }
    const res = await get<InventoryApiResponse[]>('/v1/inventory-withdrawals', {
      params,
    })

    // stockAllocationItems用にデータ変換
    const formatStockAllocationItems = res.map((item) => ({
      id: item.id,
      processedDate: item.recording_date,
      categoryId: item.category_id,
      amount: item.amount_pre_tax,
      remarks: item.remarks,
    }))
    stockAllocationItems.value = formatStockAllocationItems
  } catch (error) {
    console.error('在庫引き充て処理データの取得に失敗:', error)
    showError('在庫引き充て処理データの取得に失敗しました', 5000)
  }
}

// サマリーデータの計算
const summary = computed<StockAllocationSummary>(() => {
  const items = stockAllocationItems.value
  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0)
  const totalCount = items.length
  const processedMonth = `${year}-${month.padStart(2, '0')}`

  return {
    totalAmount,
    totalCount,
    processedMonth,
    items,
  }
})

// コンポーネントマウント時にデータを取得
onMounted(async () => {
  dataLoading.value = true
  try {
    await fetchStockAllocationByOrderId(orderId, year, month)
  } finally {
    dataLoading.value = false
  }
})
</script>

<template>
  <UiReportsEditStockAllocation :summary="summary" :loading="dataLoading" />
</template>
