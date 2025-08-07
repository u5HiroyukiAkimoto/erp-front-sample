<script setup lang="ts">
import type {
  PersistedUnpaidItem,
  NewUnpaidItem,
} from '@/components/containers/reports/edit/unpaid/types'
const unpaidEditStore = useUnpaidEditStore()
const { persistedUnpaidDebit, newUnpaidDebit } = storeToRefs(unpaidEditStore)
const {
  getUnpaidDebit,
  updateUnpaidDebit,
  addNewUnpaidItem,
  updateNewUnpaidItem,
  removeNewUnpaidItem,
} = unpaidEditStore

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

// 永続化データをUI表示用に変換
const convertPersistedToUnpaidItem = computed<PersistedUnpaidItem[]>(() => {
  return persistedUnpaidDebit.value.map((unpaidDebit) => ({
    id: unpaidDebit.id,
    payeeName: unpaidDebit.payee.name,
    expectedAmount: unpaidDebit.expectedAmount,
    actualAmount: unpaidDebit.actualAmount,
    category: unpaidDebit.categoryId === 1 ? 'material' : 'outsourcing',
    dueDate: unpaidDebit.dueDate,
    reason: unpaidDebit.reason,
    isEditable: false,
    payeeId: unpaidDebit.payee.id,
    orderId: unpaidDebit.order.id,
    orderCode: unpaidDebit.order.code,
    orderName: unpaidDebit.order.name,
    createdAt: unpaidDebit.createdAt,
    updatedAt: unpaidDebit.updatedAt,
  }))
})

// 新規データをUI表示用に変換
const convertNewToUnpaidItem = computed<NewUnpaidItem[]>(() => {
  return newUnpaidDebit.value.map((unpaidDebit) => ({
    id: unpaidDebit.id,
    payeeName: unpaidDebit.payee.name,
    expectedAmount: unpaidDebit.expectedAmount,
    actualAmount: unpaidDebit.actualAmount,
    category: unpaidDebit.categoryId === 1 ? 'material' : 'outsourcing',
    dueDate: unpaidDebit.dueDate,
    reason: unpaidDebit.reason,
    isEditable: true,
  }))
})

// 新規項目追加ハンドラー
const handleAddNewItem = () => {
  addNewUnpaidItem({})
}

// 新規項目更新ハンドラー
const handleUpdateNewItem = (
  index: number,
  updates: Partial<NewUnpaidItem>
) => {
  updateNewUnpaidItem(index, {
    payee: { id: 0, name: updates.payeeName || '', code: '' },
    expectedAmount: updates.expectedAmount || 0,
    actualAmount: updates.actualAmount || 0,
    categoryId: updates.category === 'material' ? 1 : 2,
    dueDate: updates.dueDate || '',
    reason: updates.reason || '',
  })
}

// 新規項目削除ハンドラー
const handleRemoveNewItem = (index: number) => {
  removeNewUnpaidItem(index)
}
</script>

<template>
  <UiReportsEditUnpaidForm
    v-model:persisted-items="convertPersistedToUnpaidItem"
    v-model:new-items="convertNewToUnpaidItem"
    v-model:is-loading="loading"
    @save="handleSave"
    @cancel="handleCancel"
    @add-new-item="handleAddNewItem"
    @update-new-item="handleUpdateNewItem"
    @remove-new-item="handleRemoveNewItem"
  />
</template>
