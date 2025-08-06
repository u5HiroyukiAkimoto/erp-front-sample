<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { REPORTS_TABLE_HEADERS } from '~/constants/reports/table'
import type { ReportsTableItem } from '~/components/containers/reports/types/table'

type Props = {
  items: ReportsTableItem[]
  perPage: number
  loading: boolean
}

const { items, perPage, loading } = defineProps<Props>()

const headers = REPORTS_TABLE_HEADERS

const selected = defineModel<ReportsTableItem['key_2'][]>()

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}
</script>

<template>
  <v-data-table
    v-model="selected"
    :items
    :item-value="(item) => item.key_2"
    :loading
    :headers
    :items-per-page="perPage"
    class="max-h-[650px]"
    item-selectable
    show-select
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
        :color="item.type === '完成' ? 'success' : 'error'"
        size="small"
        class="text-capitalize"
      >
        {{ item.type }}
      </v-chip>
    </template>
  </v-data-table>
</template>
