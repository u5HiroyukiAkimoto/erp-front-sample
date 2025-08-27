<script setup lang="ts">
import type { CreateUnpaidForm } from '@/stores/reports/edit/unpaid/types'
import { useUnpaidValidation } from '@/composables/reports/use-unpaid-validation'

const unpaidEditStore = useUnpaidEditStore()
const { newUnpaidDebit } = storeToRefs(unpaidEditStore)
const {
  createUnpaidDebit,
  addNewUnpaidItem,
  removeNewUnpaidItem,
  updateNewUnpaidItem,
  resetStore,
} = unpaidEditStore

const { handleApiError } = useApiErrorHandling()
const { showSuccess, showError } = useSnackbarStore()

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

onMounted(async () => {
  loading.value = true
  await fetchSuppliersList()
  loading.value = false
})

onBeforeUnmount(() => {
  resetStore()
})

const { useValidateUnpaidForm } = useUnpaidValidation()
// 保存処理
const handleSave = async () => {
  const errors = useValidateUnpaidForm(newUnpaidDebit)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }
  const payeeIdCheck = newUnpaidDebit.value.some(
    (item) => item.payeeId === null
  )
  if (payeeIdCheck) {
    showError('発注先が選択されていない未払いが存在します', 5000)
  }
  loading.value = true
  try {
    await createUnpaidDebit(orderId)
    showSuccess('未払処理を保存しました', 3000)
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

// 新規項目追加ハンドラー
const handleAddNewItem = () => {
  addNewUnpaidItem()
}

// 新規項目削除ハンドラー
const handleRemoveNewItem = (index: number) => {
  removeNewUnpaidItem(index)
}

// 新規項目更新ハンドラー
const handleUpdateNewItem = (
  index: number,
  updates: Partial<CreateUnpaidForm>
) => {
  updateNewUnpaidItem(index, updates)
}
</script>

<template>
  <UiReportsEditUnpaidForm
    :new-items="newUnpaidDebit"
    :is-loading="loading"
    :suppliers="suppliersOptions"
    @save="handleSave"
    @cancel="handleCancel"
    @add-new-item="handleAddNewItem"
    @remove-new-item="handleRemoveNewItem"
    @update-new-item="handleUpdateNewItem"
  />
</template>
