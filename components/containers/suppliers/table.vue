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
  <div class="mb-4 flex justify-end">
    <v-text-field
      v-model="searchKeyword"
      label="取引先名で検索"
      clearable
      hide-details
      density="comfortable"
      variant="outlined"
      prepend-inner-icon="mdi-magnify"
      class="max-w-sm"
    />
  </div>

  <UiSuppliersTable :items="filteredSuppliers" :loading="fetching" />
</template>
