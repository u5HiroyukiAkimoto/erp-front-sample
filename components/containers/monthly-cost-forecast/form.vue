<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-suppliers-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateSupplierData } = useSupplierValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

onMounted(async () => {
  resetSupplier()
  if (isNewPage.value) return

  fetching.value = true
  await fetchSupplierById()
  fetching.value = false
})

const fetchSupplierById = async () => {
  try {
    await getSupplierById(id)
  } catch (err) {
    handleApiError(err, '取引先データの取得に失敗しました。')
  }
}

const supplierEditStore = useSupplierEditStore()
const {
  getSupplierById,
  createSupplier,
  updateSupplier,
  resetSupplier,
  deleteSupplier,
} = supplierEditStore
const { supplier } = storeToRefs(supplierEditStore)

const isSubmitting = ref(false)

const onSubmit = async () => {
  if (isSubmitting.value) return

  // バリデーション実行
  const validationResult = validateSupplierData(supplier.value)
  if (!validationResult.isValid) {
    showError(
      `必須項目が未入力です: ${validationResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    isSubmitting.value = true

    if (isNewPage.value) {
      await createSupplier()
      showSuccess('取引先を新規登録しました')
    } else {
      await updateSupplier(id)
      showSuccess('取引先を更新しました')
    }
    navigateTo('/masters/suppliers')
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? '取引先の登録に失敗しました。'
        : '取引先の更新に失敗しました。'
    )
  } finally {
    isSubmitting.value = false
  }
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-suppliers' })
}

const onClickDelete = async () => {
  if (!confirm('本当に削除しますか？')) return

  try {
    isSubmitting.value = true
    await deleteSupplier(id)
    showSuccess('取引先を削除しました')
    navigateTo('/masters/suppliers')
  } catch (err) {
    handleApiError(err, '取引先の削除に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <UiMonthlyCostForecastForm
    v-model="supplier"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
