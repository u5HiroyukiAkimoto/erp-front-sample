<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '@/constants/orders'
import { TABLE_HEADERS } from '@/constants/orders/merge'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

type Props = {
  items: TableItem[]
  perPage: number
  loading: boolean
  showSelect?: boolean
}

const { items, perPage, loading } = defineProps<Props>()

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}

const selected = defineModel<TableItem['id'][]>()
</script>

<template>
  <v-data-table
    v-model="selected"
    :items
    :loading
    :headers="TABLE_HEADERS"
    :items-per-page="perPage"
    :show-select
    multi-sort
    fixed-header
    hide-default-footer
    no-data-text="データがありません"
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
    <template #[`item.type`]="{ item }">
      <v-chip
        :color="item.type === '入金' ? 'success' : 'error'"
        class="text-capitalize"
      >
        {{ item.type }}
      </v-chip>
    </template>

    <template #[`item.invoiceAmountPreTax`]="{ item }">
      <div class="w-full text-right">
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
