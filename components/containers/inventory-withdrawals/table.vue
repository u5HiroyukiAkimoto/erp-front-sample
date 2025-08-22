<script setup lang="ts">
type Props = {
  fetching: boolean
}

defineProps<Props>()

const BASE_PER_PAGE = 25

const inventoryStore = useInventoryStore()
const { inventories } = storeToRefs(inventoryStore)
</script>

<template>
  <UiInventoryWithdrawalsTable
    :items="inventories"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
  />
</template>
