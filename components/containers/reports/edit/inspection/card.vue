<script setup lang="ts">
import type { ReportsEditData } from '@/stores/reports/edit/types'
import type { InspectionData } from '@/composables/reports/use-inspection-form'

type Props = {
  reportData?: ReportsEditData
  loading?: boolean
}

const { reportData, loading = false } = defineProps<Props>()

const emit = defineEmits<{
  save: [data: InspectionData]
  cancel: []
}>()

// Composableを使用してロジックを分離
const { inspectionForm, isFormValid, getCurrentValues, getFormData } =
  useInspectionForm(reportData)

// 保存処理
const handleSave = () => {
  if (isFormValid.value) {
    emit('save', getFormData())
  }
}

// キャンセル処理
const handleCancel = () => {
  emit('cancel')
}

// 現在値の計算
const currentValues = computed(() => getCurrentValues())
</script>

<template>
  <UiReportsEditInspectionForm
    v-model:material-cost="inspectionForm.materialCost"
    v-model:subcontracting-cost="inspectionForm.subcontractingCost"
    v-model:is-form-valid="isFormValid"
    :current-material-cost="currentValues.materialCost"
    :current-subcontracting-cost="currentValues.subcontractingCost"
    :loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
