<script setup lang="ts">
import type { InspectionFormData } from '@/stores/reports/edit/inspection/types'

// ローカルフォーム状態
const inspectionForm = ref<InspectionFormData>({
  materialCost: 0,
  materialCumulative: 0,
  outsourcingCost: 0,
  outsourcingCumulative: 0,
})

const inspectionEditStore = useInspectionEditStore()
const { updateInspection } = inspectionEditStore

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

// 既存の仕掛データがあればフォーム初期化
watch(
  () => processedRecords.value,
  (records) => {
    const r = records?.[0]
    if (!r) return
    inspectionForm.value = {
      materialCost: r.materialCost ?? 0,
      materialCumulative: r.materialCumulative ?? 0,
      outsourcingCost: r.outsourcingCost ?? 0,
      outsourcingCumulative: r.outsourcingCumulative ?? 0,
    }
  },
  { immediate: true }
)

const handleSave = async () => {
  loading.value = true
  try {
    const params = {
      orderId,
      date: `${year}-${month}-01`,
      materialCost: inspectionForm.value.materialCost,
      materialCumulative: inspectionForm.value.materialCumulative,
      outsourcingCost: inspectionForm.value.outsourcingCost,
      outsourcingCumulative: inspectionForm.value.outsourcingCumulative,
      finishedFinanceId: processedRecords.value?.[0]?.id,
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
    :current-values="sourceRecords[0]"
    :is-loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
