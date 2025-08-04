<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { saveInspection } = reportEditStore
const { report, inspectionFormData } = storeToRefs(reportEditStore)
const { showError } = useSnackbarStore()

const { isFormValid, getCurrentValues, getFormData } = useInspectionForm(report)

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const reportId = route.params.id as string

// 保存処理（storeを経由）
const isLoading = ref(false)
const handleSave = async () => {
  if (isFormValid.value) {
    try {
      isLoading.value = true
      await saveInspection(reportId, year, month, getFormData())
    } catch (error) {
      console.error('保存に失敗しました:', error)
      showError('保存に失敗しました。もう一度お試しください。', 5000)
    } finally {
      isLoading.value = false
    }
  }
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${reportId}`)
}

// 現在値の計算
const currentValues = computed(() => getCurrentValues())
</script>

<template>
  <UiReportsEditInspectionForm
    v-model:material-cost="inspectionFormData?.materialCost"
    v-model:subcontracting-cost="inspectionFormData?.subcontractingCost"
    v-model:is-form-valid="isFormValid"
    :current-material-cost="currentValues.materialCost"
    :current-subcontracting-cost="currentValues.subcontractingCost"
    :loading="isLoading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
