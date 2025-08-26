<script setup lang="ts">
import {
  PER_PAGE_OPTIONS,
  INVENTORY_IMPORT_TABLE_HEADERS,
} from '~/constants/inventory-withdrawals/table'
import type { InventoryData } from '~/stores/inventory-withdrawals/types'
type Props = {
  items: InventoryData[]
  perPage: number
  loading: boolean
}
const { items, perPage, loading } = defineProps<Props>()

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}

const { getInventoryCategoryChip } = useTableInventoryFormatters()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="INVENTORY_IMPORT_TABLE_HEADERS"
    :items-per-page="perPage"
    class="max-h-[700px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #top="{ page, itemsPerPage }">
      <v-data-table-footer
        :items-per-page-options="PER_PAGE_OPTIONS"
        items-per-page-text="表示件数"
        :page-text="pageText(page, itemsPerPage)"
        :items-per-page="perPage"
        :items-length="items.length"
      />
    </template>

    <template #[`item.categoryId`]="{ item }">
      <v-chip
        :color="getInventoryCategoryChip(item.categoryId).color"
        size="small"
        variant="tonal"
        class="text-nowrap"
      >
        {{ getInventoryCategoryChip(item.categoryId).label }}
      </v-chip>
    </template>

    <template #[`item.amountPreTax`]="{ item }">
      <span class="text-nowrap text-right block">
        {{ item.amountPreTax.toLocaleString() }}
      </span>
    </template>

    <template #[`item.remarks`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.remarks }}</span>
    </template>
  </v-data-table>
</template>
