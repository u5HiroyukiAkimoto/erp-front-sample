<script setup lang="ts">
const unpaidStore = useUnpaidStore()
const { constructionFinancialDetail, unpaidForm } = storeToRefs(unpaidStore)
const { fetchConstructionFinancialDetail, updateUnpaid } = unpaidStore

const { showError, showSuccess } = useSnackbarStore()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string
const constructionFinancialId = route.params.construction_financial_id as string

// データを初期化
onMounted(async () => {
  await fetchUnpaidDetail()
})

const isLoading = ref(true)
const fetchUnpaidDetail = async () => {
  if (!constructionFinancialId) {
    showError('完成未成IDが取得できませんでした', 5000)
    return
  }
  isLoading.value = true
  try {
    await fetchConstructionFinancialDetail(constructionFinancialId)
  } catch (error) {
    console.error('データの取得に失敗:', error)
    showError('データの取得に失敗しました', 5000)
  } finally {
    isLoading.value = false
  }
}

// 保存処理
const handleSave = async () => {
  if (!constructionFinancialId) {
    showError('完成未成IDが取得できませんでした', 5000)
    return
  }

  try {
    await updateUnpaid(constructionFinancialId)
    showSuccess('未払処理を保存しました', 3000)
    // 成功後にリダイレクト
    navigateTo(`/reports/${orderId}/${year}/${month}`)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

const currentValues = computed(() => {
  return {
    materialCumulative:
      constructionFinancialDetail.value?.materialCumulative || 0,
    outsourcingCumulative:
      constructionFinancialDetail.value?.outsourcingCumulative || 0,
  }
})
</script>

<template>
  <UiReportsEditUnpaidForm
    v-model:items="unpaidForm.items"
    v-model:is-loading="isLoading"
    :current-material-cumulative="currentValues.materialCumulative"
    :current-outsourcing-cumulative="currentValues.outsourcingCumulative"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
