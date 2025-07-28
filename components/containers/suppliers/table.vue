<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchSupplierList()
  fetching.value = false
})

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore
const { suppliers } = storeToRefs(supplierStore)

const fetchSupplierList = async () => {
  try {
    await fetchSuppliers()
  } catch (error) {
    handleApiError(error, '建築業種データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiSuppliersTable :items="suppliers" :loading="fetching" />
</template>
