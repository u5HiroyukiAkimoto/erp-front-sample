<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'

export type Item = {
  department: string
  project: string
  siteId: string
  client: string
  construction: string
  amount: string
  scheduledDate: string
  billingType: string
  note: string
}

type Props = {
  items: Item[]
  perPage: number
  loading: boolean
}

type Emit = {
  click: [item: Item]
}

const { items, perPage } = defineProps<Props>()
const emit = defineEmits<Emit>()

// テーブルのカラム定義
const headers = [
  {
    title: '入金/出金',
    value: 'type',
    sortable: true,
    cellProps: { class: 'fixed-col-1' },
    headerProps: { class: '!bg-primary-light fixed-col-1' },
  },
  {
    title: '部門',
    value: 'department',
    sortable: true,
    cellProps: { class: 'fixed-col-2' },
    headerProps: { class: '!bg-primary-light fixed-col-2' },
  },
  {
    title: 'プロジェクト名',
    value: 'project',
    sortable: true,
    color: 'primary',
    cellProps: { class: 'fixed-col-3' },
    headerProps: { class: '!bg-primary-light fixed-col-3' },
  },
  {
    title: 'サイトID',
    value: 'siteId',
    sortable: true,
    cellProps: { class: 'fixed-col-4' },
    headerProps: { class: '!bg-primary-light fixed-col-4' },
  },
  {
    title: 'オーダーID',
    value: 'siteId',
    sortable: true,
    cellProps: { class: 'fixed-col-5' },
    headerProps: { class: '!bg-primary-light fixed-col-5' },
  },
  {
    title: '取引先',
    value: 'client',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '工事名',
    value: 'construction',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '金額(税別)',
    value: 'amount',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '入金予定日',
    value: 'scheduledDate',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '請求の種別',
    value: 'billingType',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  { title: '備考', value: 'note', headerProps: { class: '!bg-primary-light' } },
] as const

const onClickSelect = (item: Item) => {
  emit('click', item)
}

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}
</script>

<template>
  <div class="overflow-x-auto">
    <v-data-table
      :items
      :loading
      :headers
      :items-per-page="perPage"
      multi-sort
      hover
      fixed-header
      item-selectable
      hide-default-footer
      @click:row="onClickSelect"
    >
      <template #top="{ page, itemsPerPage }">
        <v-data-table-footer
          :items-per-page-options="PER_PAGE_OPTIONS"
          items-per-page-text="表示件数"
          :page-text="pageText(page, itemsPerPage)"
          :items-per-page="perPage"
          :items-length="items.length"
        />
      </template>
      <template #[`item.note`]="{ item }">
        <span class="truncate block max-w-xs">{{ item.note }}</span>
      </template>
    </v-data-table>
  </div>
</template>

<style scoped>
:deep(
    .v-table.v-table--hover
      > .v-table__wrapper
      > table
      > tbody
      > tr
      > td[class*='fixed-col']
  ),
:deep(
    .v-table.v-table--hover
      > .v-table__wrapper
      > table
      > thead
      > tr
      > th[class*='fixed-col']
  ) {
  @apply sticky bg-white z-[10];
}
:deep(.fixed-col-1) {
  @apply min-w-[100px];
}
:deep(.fixed-col-2) {
  @apply min-w-[130px] left-[100px];
}
:deep(.fixed-col-3) {
  @apply min-w-[150px] left-[230px];
}
:deep(.fixed-col-4) {
  @apply min-w-[160px] left-[380px];
}
:deep(.fixed-col-5) {
  @apply min-w-[160px] left-[540px];
}
</style>
