<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '@/constants/orders/table'
import { TABLE_HEADERS } from '@/constants/orders/merge'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'
import useTableSelection from '@/composables/orders/use-table-selection'
import useTablePagination from '@/composables/orders/use-table-pagination'

type Props = {
  items: TableItem[]
  perPage: number
  loading: boolean
  showSelect?: boolean
}

const { items, perPage, loading } = defineProps<Props>()

const selected = defineModel<TableItem['id'][]>()

const itemsRef = toRef(() => items)
const totalItemsRef = computed(() => items.length)

const {
  isAllSelected,
  isIndeterminate,
  isDisplayCheckbox,
  isItemSelected,
  toggleSelectAll,
  toggleItemSelection,
} = useTableSelection(itemsRef, selected)

const { pageText } = useTablePagination(totalItemsRef)
</script>

<template>
  <v-data-table
    v-model="selected"
    :items="items"
    :loading
    density="compact"
    :headers="TABLE_HEADERS"
    :items-per-page="perPage"
    :show-select
    multi-sort
    fixed-header
    hide-default-footer
    no-data-text="データがありません"
    :item-value="(item) => item.id"
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>
    <template #top="{ page, itemsPerPage }">
      <v-data-table-footer
        :items-per-page-options="PER_PAGE_OPTIONS"
        items-per-page-text="表示件数"
        :page-text="pageText(page, itemsPerPage)"
        :items-per-page="itemsPerPage"
        :items-length="items.length"
      />
    </template>

    <template #[`item.data-table-select`]="{ item }">
      <v-checkbox-btn
        v-if="isDisplayCheckbox(item)"
        :model-value="isItemSelected(item)"
        @update:model-value="toggleItemSelection(item)"
      />
    </template>

    <template #[`header.data-table-select`]>
      <v-checkbox-btn
        :model-value="isAllSelected"
        :indeterminate="isIndeterminate"
        @update:model-value="toggleSelectAll"
      />
    </template>

    <template #[`item.type`]="{ item }">
      <v-chip
        :color="item.type === '入金' ? 'success' : 'error'"
        size="small"
        class="text-capitalize"
      >
        {{ item.type }}
      </v-chip>
    </template>

    <template #[`item.invoiceAmountPreTax`]="{ item }">
      <div
        class="w-full text-right"
        :class="{ 'text-red-400': item.invoiceAmountPreTax < 0 }"
      >
        {{ item.invoiceAmountPreTax.toLocaleString() }} 円
      </div>
    </template>
  </v-data-table>
</template>

<style scoped>
:deep(.v-data-table__th) {
  @apply !bg-primary-light;
}
</style>
