<script setup lang="ts">
import { INVENTORY_IMPORT_TABLE_HEADERS } from '~/constants/inventory-withdrawals/table'
import type { InventoryData } from '~/stores/inventory-withdrawals/types'
type Props = {
  items: InventoryData[]
  loading: boolean
}
const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="INVENTORY_IMPORT_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.remarks`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.remarks }}</span>
    </template>
  </v-data-table>
</template>
