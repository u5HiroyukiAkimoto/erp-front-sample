<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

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
  <UiInventoryWithdrawalsTable :items="inventories" :loading="fetching" />
</template>
