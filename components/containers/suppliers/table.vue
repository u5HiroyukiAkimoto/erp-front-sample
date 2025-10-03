<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)
const searchKeyword = ref('')

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore
const { suppliers } = storeToRefs(supplierStore)

const filteredSuppliers = computed(() => {
  if (!searchKeyword.value) return suppliers.value
  return suppliers.value.filter((s) =>
    s.name?.toLowerCase().includes(searchKeyword.value.toLowerCase())
  )
})

const fetchSupplierList = async () => {
  try {
    await fetchSuppliers()
  } catch (error) {
    handleApiError(error, '取引先データの取得に失敗しました。')
  }
}

onMounted(async () => {
  fetching.value = true
  await fetchSupplierList()
  fetching.value = false
})
</script>

<template>
  <UiSuppliersTable :items="filteredSuppliers" :loading="fetching" />
</template>
