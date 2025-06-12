<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'

export type Item = {
  select: boolean
  orderId: string
  siteId: string
  projectName: string
  SupplierName: string
  constructionName: string
  credits: string
  debits: string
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
    title: '選択',
    align: 'center',
    value: 'select',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'オーダーID/物件ID',
    value: 'orderId',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'サイトID',
    value: 'siteId',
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
    value: 'constructionName',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '入金データ',
    value: 'credits',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'justify-center' },
  },
  {
    title: '出金データ',
    value: 'debits',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'justify-center' },
  },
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
      item-selectable
      hide-default-footer
      @click:row="onClickSelect"
    >
      <template #top="{ page, itemsPerPage }">
        <div class="flex justify-between items-center">
          <p class="text-gray text-sm">
            詳細を確認・編集したい行にチェックをつけて「確認・編集」ボタンを押してください。
          </p>
          <v-data-table-footer
            :items-per-page-options="PER_PAGE_OPTIONS"
            items-per-page-text="表示件数"
            :page-text="pageText(page, itemsPerPage)"
            :items-per-page="perPage"
            :items-length="items.length"
          />
        </div>
      </template>
      <template #[`item.checkbox`]="{ item }">
        <v-checkbox-btn
          v-model="item.select"
          color="primaryDark"
          hide-details
        />
      </template>
      <template #[`item.credits`]="{ item }"> {{ item.credits }}件 </template>
      <template #[`item.debits`]="{ item }"> {{ item.debits }}件 </template>
    </v-data-table>
    <div class="flex justify-center mt-10">
      <v-btn color="primaryDark" size="large" text="確認・編集" type="submit" />
    </div>
  </div>
</template>

<style scoped></style>
