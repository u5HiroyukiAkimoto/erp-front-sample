<script setup lang="ts">
import type {
  StockAllocationSummary,
  StockAllocationProps,
  StockAllocationItem,
} from '@/components/containers/reports/edit/types/stock-allocation'

withDefaults(defineProps<StockAllocationProps>(), {
  loading: false,
})

const route = useRoute()
const orderId = route.params.order_id as string
const year = route.params.year as string
const month = route.params.month as string

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

// eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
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
    // TODO: 実際のAPI実装時にコメントアウトを解除
    // stockAllocationItems.value = await get<StockAllocationItem[]>(
    //   '/v1/stock-allocations',
    //   {
    //     params: {
    //       'order-id': orderId,
    //       year: year,
    //       month: month,
    //     },
    //   }
    // )

    // 暫定対応：ダミーデータを使用
    console.log('暫定対応：ダミーデータを使用しています', {
      orderId,
      year,
      month,
    })
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 1秒の遅延でAPIコールを模擬

    // ダミーデータ
    stockAllocationItems.value = [
      {
        id: '1',
        processedDate: `${year}-${month.padStart(2, '0')}-15`,
        materialName: '鉄筋（D13）',
        amount: 250000,
        quantity: 1000,
        unit: 'kg',
      },
      {
        id: '2',
        processedDate: `${year}-${month.padStart(2, '0')}-20`,
        materialName: 'コンクリート（C24）',
        amount: 180000,
        quantity: 50,
        unit: 'm³',
      },
      {
        id: '3',
        processedDate: `${year}-${month.padStart(2, '0')}-25`,
        materialName: '型枠合板',
        amount: 95000,
        quantity: 200,
        unit: '枚',
      },
    ]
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
