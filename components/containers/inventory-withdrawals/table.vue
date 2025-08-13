<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

const BASE_PER_PAGE = 25

onMounted(async () => {
  fetching.value = true
  await fetchInventoryList()
  fetching.value = false
})

const inventoryStore = useInventoryStore()
const { fetchInventories } = inventoryStore
const { inventories } = storeToRefs(inventoryStore)

const fetchInventoryList = async () => {
  try {
    await fetchInventories()
  } catch (error) {
    handleApiError(error, '在庫データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiInventoryWithdrawalsTable
    :items="inventories"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
  />
</template>
