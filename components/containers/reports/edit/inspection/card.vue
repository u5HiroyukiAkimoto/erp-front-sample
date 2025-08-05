<script setup lang="ts">
const inspectionStore = useInspectionStore()
const { constructionFinancialDetail, inspectionForm, loading } =
  storeToRefs(inspectionStore)

const { showError, showSuccess } = useSnackbarStore()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const constructionFinancialId = route.params.id as string

// データを初期化
onMounted(async () => {
  if (constructionFinancialId) {
    try {
      await inspectionStore.fetchConstructionFinancialDetail(
        constructionFinancialId
      )
    } catch (error) {
      console.error('データの取得に失敗:', error)
      showError('データの取得に失敗しました', 5000)
    }
  }
})

// 保存処理
const handleSave = async () => {
  if (!constructionFinancialId) return

  try {
    await inspectionStore.updateInspection(constructionFinancialId)
    showSuccess('仕掛処理を保存しました', 3000)
    // 成功後にリダイレクト
    navigateTo(`/reports/${constructionFinancialId}/${year}/${month}`)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${constructionFinancialId}/${year}/${month}`)
}

const currentValues = computed(() => {
  return {
    materialCost: constructionFinancialDetail.value?.materialCost || 0,
    outsourcingCost: constructionFinancialDetail.value?.outsourcingCost || 0,
  }
})
</script>

<template>
  <UiReportsEditInspectionForm
    v-model:items="inspectionForm"
    :current-material-cost="currentValues.materialCost"
    :current-outsourcing-cost="currentValues.outsourcingCost"
    :loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
