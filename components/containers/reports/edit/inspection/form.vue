<script setup lang="ts">
const inspectionStore = useInspectionStore()
const { inspectionForm } = storeToRefs(inspectionStore)
const { updateInspection, setForm } = inspectionStore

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

const currentValues = computed(() => {
  const firstRecord = pendingRecords.value[0]
  setForm(firstRecord)
  return {
    materialCost: firstRecord?.materialCost || 0,
    materialCumulative: firstRecord?.materialCumulative || 0,
    outsourcingCost: firstRecord?.outsourcingCost || 0,
    outsourcingCumulative: firstRecord?.outsourcingCumulative || 0,
  }
})
</script>

<template>
  <UiReportsEditInspectionForm
    :items="inspectionForm"
    :current-material-cost="currentValues.materialCost"
    :current-material-cumulative="currentValues.materialCumulative"
    :current-outsourcing-cost="currentValues.outsourcingCost"
    :current-outsourcing-cumulative="currentValues.outsourcingCumulative"
    :is-loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
