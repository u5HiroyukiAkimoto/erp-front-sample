<script setup lang="ts">
// ルートからパラメータを取得
const route = useRoute()
const orderId = route.params.order_id as string
const year = route.params.year as string
const month = route.params.month as string

// Store
const reportEditStore = useReportEditStore()
const { completedRecords } = storeToRefs(reportEditStore)
const { fetchConstructionFinancial } = reportEditStore

// ローディング状態
const loading = ref(false)

// データ取得
const fetchData = async () => {
  loading.value = true
  try {
    await fetchConstructionFinancial({
      orderId,
      year,
      month,
    })
  } catch (error) {
    console.error('仕掛り明細データの取得に失敗:', error)
    useSnackbarStore().showError('仕掛り明細データの取得に失敗しました', 5000)
  } finally {
    loading.value = false
  }
}

// 仕掛り明細データの生成
const workInProgressDetails = computed(() => {
  if (!completedRecords.value || completedRecords.value.length === 0) return []

  const details: Array<{
    amount: number
    category: string
    targetMonth: string
    type: 'material' | 'outsourcing'
    formattedAmount: string
  }> = []

  completedRecords.value.forEach((record) => {
    const targetMonth = new Date(record.recordingDate).toLocaleDateString(
      'ja-JP',
      {
        year: 'numeric',
        month: 'long',
      }
    )

    // 材料費の明細
    if (record.materialCost > 0) {
      details.push({
        amount: record.materialCost,
        category: '材料費',
        targetMonth,
        type: 'material',
        formattedAmount: record.materialCost.toLocaleString(),
      })
    }

    // 外注費の明細
    if (record.outsourcingCost > 0) {
      details.push({
        amount: record.outsourcingCost,
        category: '外注費',
        targetMonth,
        type: 'outsourcing',
        formattedAmount: record.outsourcingCost.toLocaleString(),
      })
    }
  })

  return details.sort((a, b) => {
    // まず月でソート、次に種別でソート
    if (a.targetMonth !== b.targetMonth) {
      return a.targetMonth.localeCompare(b.targetMonth)
    }
    return a.category.localeCompare(b.category)
  })
})

// マウント時にデータ取得
onMounted(() => {
  fetchData()
})
</script>

<template>
  <UiReportsWorkInProgressDetails
    :details="workInProgressDetails"
    :loading="loading"
  />
</template>
