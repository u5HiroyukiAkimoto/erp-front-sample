<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-cog',
  breadcrumbs: [
    { title: 'マスター管理', to: '/masters/admin' },
    { title: '取引先マスター', to: '/masters/suppliers' },
  ],
})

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
  <div class="flex justify-end items-center gap-2 mb-4">
    <div class="flex items-center gap-2">
      <v-btn color="primaryDark" to="/masters/suppliers/new">
        取引先マスター新規登録
        <v-icon class="ml-1">mdi-plus</v-icon>
      </v-btn>
      <ContainersSuppliersCsvDownload />
    </div>
  </div>

  <div class="mb-4">
    <div class="p-4 bg-primary-light">
      <div class="v-row v-row--dense">
        <!-- 取引先名検索 -->
        <div class="v-col-md-4 v-col-12">
          <label class="text-gray text-sm block mb-1">取引先名</label>
          <v-text-field
            v-model="searchKeyword"
            placeholder="取引先名で検索"
            clearable
            hide-details
            density="comfortable"
            variant="outlined"
            prepend-inner-icon="mdi-magnify"
            bg-color="white"
            class="max-w-sm"
          />
        </div>
      </div>
    </div>
  </div>

  <!-- 一覧 -->
  <div class="mb-4">
    <UiSuppliersTable :items="filteredSuppliers" :loading="fetching" />
  </div>
</template>
