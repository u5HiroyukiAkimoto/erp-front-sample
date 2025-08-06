<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const inspectionStore = useInspectionStore()
const { constructionFinancialDetail } = storeToRefs(inspectionStore)
const { fetchConstructionFinancialDetail } = inspectionStore
const loading = ref(false)

const records = computed(() => {
  return constructionFinancialDetail.value
    ? [constructionFinancialDetail.value]
    : []
})

const fetchConstructionFinancialData = async () => {
  loading.value = true
  try {
    const route = useRoute()
    const constructionFinancialId = route.params
      .construction_financial_id as string
    await fetchConstructionFinancialDetail(constructionFinancialId)
  } catch (error) {
    console.error('データの取得に失敗:', error)
    showError('データの取得に失敗しました', 5000)
  }
  loading.value = false
}

onMounted(async () => {
  await fetchConstructionFinancialData()
})
</script>

<template>
  <UiReportsEditTable :records :loading />
</template>
