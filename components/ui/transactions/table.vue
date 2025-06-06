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
    title: '部門',
    value: 'department',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'プロジェクト名',
    value: 'project',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'オーダーID',
    value: 'siteId',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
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
</template>
