<script setup lang="ts">
const inspectionEditStore = useInspectionEditStore()
const { createInspection, updateInspection } = inspectionEditStore
const { inspection } = storeToRefs(inspectionEditStore)

const reportEditStore = useReportEditStore()
const { sourceRecords, processedRecords } = storeToRefs(reportEditStore)

const { showError, showSuccess } = useSnackbarStore()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

const postInspectionData = async () => {
  try {
    const orderIdNum = Number(orderId)
    await createInspection(orderIdNum)
    showSuccess('仕掛処理を新規作成しました', 3000)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
}

const putInspectionData = async () => {
  try {
    const unfinishedFinanceId = processedRecords.value[0].id
    const finishedFinanceId = sourceRecords.value[0].id
    await updateInspection(finishedFinanceId, unfinishedFinanceId)
    showSuccess('仕掛処理を保存しました', 3000)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
}

const handleSave = async () => {
  loading.value = true
  // MEMO: 仕掛レコードがない場合は新規作成
  if (processedRecords.value.length === 0) {
    await postInspectionData()
  } else {
    await putInspectionData()
  }
  loading.value = false
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

const handleCancel = () => {
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

// 安全に boolean を返す（レコード未取得時は false）
const isEdit = computed(() => {
  const first = sourceRecords.value[0]
  return !!(first && first.isDone === false)
})
</script>

<template>
  <UiReportsEditInspectionForm
    :items="inspection"
    :current-values="sourceRecords[0]"
    :is-loading="loading"
    :is-edit="isEdit"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
