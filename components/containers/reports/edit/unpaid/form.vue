<script setup lang="ts">
import type { UnpaidItem } from '@/components/containers/reports/edit/unpaid/types'
const unpaidEditStore = useUnpaidEditStore()
const { unpaidDebit } = storeToRefs(unpaidEditStore)
const { getUnpaidDebit, updateUnpaidDebit } = unpaidEditStore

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

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})
const fetchUnpaidDetail = async () => {
  if (!constructionFinancialId) {
    showError('完成未成IDが取得できませんでした', 5000)
    return
  }
  loading.value = true
  try {
    await getUnpaidDebit(constructionFinancialId)
  } catch (error) {
    console.error('データの取得に失敗:', error)
    showError('データの取得に失敗しました', 5000)
  } finally {
    loading.value = false
  }
}

// 保存処理
const handleSave = async () => {
  if (!constructionFinancialId) {
    showError('完成未成IDが取得できませんでした', 5000)
    return
  }

  loading.value = true
  try {
    await updateUnpaidDebit(constructionFinancialId)
    showSuccess('未払処理を保存しました', 3000)
    // 成功後にリダイレクト
    navigateTo(`/reports/${orderId}/${year}/${month}`)
  } catch (error) {
    console.error('保存に失敗しました:', error)
    showError('保存に失敗しました。もう一度お試しください。', 5000)
  }
  loading.value = false
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

const convertToUnpaidItem = computed<UnpaidItem[]>(() => {
  return unpaidDebit.value.map((unpaidDebit) => ({
    id: unpaidDebit.id,
    payeeName: unpaidDebit.payee.name,
    expectedAmount: unpaidDebit.expectedAmount,
    actualAmount: unpaidDebit.actualAmount,
    category: unpaidDebit.categoryId === 1 ? 'material' : 'outsourcing',
    dueDate: unpaidDebit.dueDate,
    reason: unpaidDebit.reason,
  }))
})
</script>

<template>
  <UiReportsEditUnpaidForm
    v-model:items="convertToUnpaidItem"
    v-model:is-loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
  />
</template>
