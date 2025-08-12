<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { REPORTS_TABLE_HEADERS } from '~/constants/reports/table'
import type { ReportsData } from '~/components/containers/reports/types/index'

type Props = {
  items: ReportsData[]
  perPage: number
  loading: boolean
}

const { items, perPage, loading } = defineProps<Props>()

const headers = REPORTS_TABLE_HEADERS

type Emit = {
  click: [item: ReportsData]
}
const emit = defineEmits<Emit>()

const onClickSelect = (e: Event, row: { item: ReportsData }) => {
  emit('click', row.item)
}

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers
    :items-per-page="perPage"
    class="max-h-[650px]"
    item-selectable
    show-select
    @click:row="onClickSelect"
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

    <template #[`item.isDone`]="{ item }">
      <v-chip
        :color="item.isDone ? 'success' : 'error'"
        size="small"
        class="text-capitalize"
      >
        {{ item.isDone ? '完成' : '未成' }}
      </v-chip>
    </template>
    <template #[`item.orderCode`]="{ item }">
      {{ item.orderCode }}
    </template>

    <template #[`item.orderName`]="{ item }">
      {{ item.orderName }}
    </template>
  </v-data-table>
</template>
