<script setup lang="ts">
import type {
  PersistedUnpaidItem,
  NewUnpaidItem,
} from '@/components/containers/reports/edit/unpaid/types'
const unpaidStore = useUnpaidStore()
const { unpaidDebits } = storeToRefs(unpaidStore)
const { fetchUnpaidDebits } = unpaidStore

const unpaidEditStore = useUnpaidEditStore()
const { newUnpaidDebit } = storeToRefs(unpaidEditStore)
const { updateUnpaidDebit, addNewUnpaidItem, removeNewUnpaidItem } =
  unpaidEditStore

const { handleApiError } = useApiErrorHandling()
const { showSuccess } = useSnackbarStore()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string
const constructionFinancialId = route.params.construction_financial_id as string

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

// データを初期化
onMounted(async () => {
  loading.value = true
  await Promise.all([fetchUnpaidDetail(), fetchSuppliersList()])
  loading.value = false
})

const fetchUnpaidDetail = async () => {
  try {
    const params = {
      orderId: Number(orderId),
      date: `${year}-${month}-01`, // YYYY-MM-DD形式で渡す
    }
    await fetchUnpaidDebits(params)
  } catch (error) {
    handleApiError(error, 'データの取得に失敗しました。')
  }
}

// 保存処理
const handleSave = async () => {
  loading.value = true
  try {
    await updateUnpaidDebit(constructionFinancialId)
    showSuccess('未払処理を保存しました', 3000)
    // 成功後にリダイレクト
    navigateTo(`/reports/${orderId}/${year}/${month}`)
  } catch (error) {
    handleApiError(error, '保存に失敗しました。もう一度お試しください。')
  }
  loading.value = false
}

// キャンセル処理
const handleCancel = () => {
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

// 永続化データをUI表示用に変換
const convertPersistedToUnpaidItem = computed<PersistedUnpaidItem[]>(() => {
  return unpaidDebits.value.map((unpaidDebit) => ({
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

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore
const { suppliers } = storeToRefs(supplierStore)
const fetchSuppliersList = async () => {
  try {
    await fetchSuppliers()
  } catch (error) {
    handleApiError(error, '入出金データの再取得に失敗しました。')
  }
}
const suppliersOptions = computed(() => {
  return suppliers.value.map((supplier) => ({
    value: supplier.id,
    title: supplier.name,
  }))
})

// 新規データをUI表示用に変換
const convertNewToUnpaidItem = computed<NewUnpaidItem[]>(() => {
  return newUnpaidDebit.value.map((unpaidDebit, index) => ({
    id: index, // インデックスを一時的なIDとして使用
    payeeName:
      suppliersOptions.value.find(
        (supplier) => supplier.value === unpaidDebit.payeeId
      )?.title || '未選択',
    expectedAmount: unpaidDebit.expectedAmount || 0,
    category: unpaidDebit.categoryId === 1 ? 'material' : 'outsourcing',
    dueDate: unpaidDebit.dueDate || '',
    reason: unpaidDebit.reason || '',
    isEditable: true,
  }))
})

// 新規項目追加ハンドラー
const handleAddNewItem = () => {
  addNewUnpaidItem()
}

// 新規項目削除ハンドラー
const handleRemoveNewItem = (index: number) => {
  removeNewUnpaidItem(index)
}
</script>

<template>
  <UiReportsEditUnpaidForm
    :persisted-items="convertPersistedToUnpaidItem"
    :new-items="convertNewToUnpaidItem"
    :is-loading="loading"
    :suppliers="suppliersOptions"
    @save="handleSave"
    @cancel="handleCancel"
    @add-new-item="handleAddNewItem"
    @remove-new-item="handleRemoveNewItem"
  />
</template>
