<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import type { SearchOrder } from '@/components/containers/orders/types/search'

type Props = {
  items: SearchOrder[]
  perPage: number
  loading: boolean
}

type Emit = {
  click: [id: number | string]
}
const { items, perPage } = defineProps<Props>()
const emit = defineEmits<Emit>()
// テーブルのカラム定義
const headers = computed(() => {
  const base = [
    {
      title: 'オーダーID/物件ID',
      value: 'code',
      sortable: true,
      cellProps: { class: 'text-nowrap' },
      headerProps: { class: '!bg-primary-light text-nowrap' },
    },
    {
      title: 'サイトID',
      value: 'siteCode',
      sortable: true,
      color: 'primary',
      headerProps: { class: '!bg-primary-light text-nowrap' },
    },
    {
      title: 'プロジェクト名',
      value: 'projectName',
      sortable: true,
      headerProps: { class: '!bg-primary-light text-nowrap' },
    },
    {
      title: '取引先',
      value: 'SupplierName',
      sortable: true,
      headerProps: { class: '!bg-primary-light text-nowrap' },
    },
    {
      title: '工事名',
      value: 'name',
      sortable: true,
      headerProps: { class: '!bg-primary-light text-nowrap' },
    },
    {
      title: '入金データ',
      value: 'creditsCount',
      sortable: true,
      headerProps: { class: '!bg-primary-light text-nowrap' },
      cellProps: { class: 'justify-center' },
    },
    {
      title: '出金データ',
      value: 'debitsCount',
      headerProps: { class: '!bg-primary-light text-nowrap' },
      cellProps: { class: 'justify-center' },
    },
  ]
  return base
})

const onClickSelect = (e: Event, row: { item: SearchOrder }) => {
  const id: number | string = row.item.id
  emit('click', id)
}

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}
</script>

<template>
  <div>
    <v-data-table
      :items
      :loading
      :headers
      :items-per-page="perPage"
      multi-sort
      class="max-h-[600px]"
      hover
      fixed-header
      hide-default-footer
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
          :items-per-page="perPage"
          :items-length="items.length"
        />
      </template>
      <template #[`item.credits`]="{ item }">
        {{ item.creditsCount }}件
      </template>
      <template #[`item.debits`]="{ item }">
        {{ item.debitsCount }}件
      </template>
    </v-data-table>
  </div>
</template>
