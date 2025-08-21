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

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

const handleSave = async () => {
  loading.value = true
  try {
    const params = {
      orderId,
      date: `${year}-${month}-01`,
    }
    await updateInspection(params)
    showSuccess('仕掛処理を保存しました', 3000)
    navigateTo(`/reports/${orderId}/${year}/${month}`)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
  loading.value = false
}

const handleCancel = () => {
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}
</script>

<template>
  <UiReportsEditInspectionForm
    :items="inspectionForm"
    :current-values="pendingRecords[0]"
    :is-loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
