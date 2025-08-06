<script setup lang="ts">
const inspectionStore = useInspectionStore()
const { inspectionForm } = storeToRefs(inspectionStore)
const { updateInspection } = inspectionStore

const reportEditStore = useReportEditStore()
const { pendingRecords } = storeToRefs(reportEditStore)

const { showError, showSuccess } = useSnackbarStore()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string
const constructionFinancialId = route.params.construction_financial_id as string

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

// 保存処理
const handleSave = async () => {
  if (!constructionFinancialId) {
    showError('完成未成IDが取得できませんでした', 5000)
    return
  }

  loading.value = true
  try {
    await updateInspection(constructionFinancialId)
    showSuccess('仕掛処理を保存しました', 3000)
    // 成功後にリダイレクト
    navigateTo(`/reports/${orderId}/${year}/${month}`)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
  loading.value = false
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

const currentValues = computed(() => {
  const firstRecord = pendingRecords.value[0]
  return {
    materialCumulative: firstRecord?.materialCumulative || 0,
    outsourcingCumulative: firstRecord?.outsourcingCumulative || 0,
  }
})
</script>

<template>
  <UiReportsEditInspectionForm
    :items="inspectionForm"
    :current-material-cumulative="currentValues.materialCumulative"
    :current-outsourcing-cumulative="currentValues.outsourcingCumulative"
    :is-loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
