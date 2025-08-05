<script setup lang="ts">
type Props = {
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

// Store
const reportEditStore = useReportEditStore()
const { completedRecords } = storeToRefs(reportEditStore)

// 仕掛り明細データの生成
const workInProgressDetails = computed(() => {
  if (!completedRecords.value?.length) return []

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
    if (a.targetMonth !== b.targetMonth) {
      return a.targetMonth.localeCompare(b.targetMonth)
    }
    return a.category.localeCompare(b.category)
  })
})
</script>

<template>
  <UiReportsWorkInProgressDetails :details="workInProgressDetails" :loading />
</template>
