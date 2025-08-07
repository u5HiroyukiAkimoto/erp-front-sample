<script setup lang="ts">
import { STOCK_IMPORT_TABLE_HEADERS } from '~/constants/stock-imports/table'
import type { StockData } from '@/stores/stock-imports/types'
type Props = {
  items: StockData[]
  loading: boolean
}
const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="STOCK_IMPORT_TABLE_HEADERS"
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

    <!-- <template #[`item.remarks`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.remarks }}</span>
    </template> -->
  </v-data-table>
</template>
