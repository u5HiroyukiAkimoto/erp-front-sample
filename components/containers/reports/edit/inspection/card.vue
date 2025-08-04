<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { saveInspection } = reportEditStore
const { report, inspectionFormData } = storeToRefs(reportEditStore)
const { showError } = useSnackbarStore()

const { validateForm } = useInspectionForm()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const reportId = route.params.id as string

const isLoading = ref(false)
const handleSave = async () => {
  if (!validateForm(inspectionFormData.value)) {
    showError('入力内容に誤りがあります。確認してください。', 5000)
    return
  }

  try {
    isLoading.value = true
    const params = {
      id: reportId,
      year,
      month,
    }
    await saveInspection(params)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  } finally {
    isLoading.value = false
  }
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${reportId}`)
}

const currentValues = computed(() => {
  return {
    materialCost: report.value?.materialCostMonthly || 0,
    subcontractingCost: report.value?.subcontractingCostMonthly || 0,
  }
})
</script>

<template>
  <UiReportsEditInspectionForm
    :items="inspectionFormData"
    :current-material-cost="currentValues.materialCost"
    :current-subcontracting-cost="currentValues.subcontractingCost"
    :loading="isLoading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
