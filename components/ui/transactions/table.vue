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
    title: '入/出',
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
    value: 'orderId',
    sortable: true,
    cellProps: { class: 'fixed-col-5' },
    headerProps: { class: '!bg-primary-light fixed-col-5' },
  },
  {
    title: '工事名',
    value: 'constructionName',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '入金情報',
    align: 'center',
    headerProps: { class: '!bg-primary-light' },
    children: [
      {
        title: '顧客名',
        value: 'creditSupplierName',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '客先の注文書番号',
        value: 'creditOrderNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '請求金額(税別)',
        value: 'creditInvoiceAmountPreTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '請求金額(税込)',
        value: 'creditInvoiceAmountWithTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '課税区分',
        value: 'creditTaxCategory',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '税率',
        value: 'creditTaxRate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: 'MTI発行した請求書番号',
        value: 'creditInvoiceNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '請求日',
        value: 'creditInvoiceDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '検収日',
        value: 'creditAcceptanceDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '計上日',
        value: 'creditRecordingDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '入金予定日',
        value: 'creditExpectedPaymentDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '科目名',
        value: 'creditCategoryName',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: 'SB関連工事か否か',
        value: 'creditIsSbRelated',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: 'でんさい/手形',
        value: 'creditElectronicBill',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '備考',
        value: 'creditNote',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '更新日時',
        value: 'creditUpdatedAt',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
    ],
  },
  {
    title: '出金情報',
    align: 'center',
    headerProps: { class: '!bg-primary-light' },
    children: [
      {
        title: '支払先名',
        value: 'paymentSupplierName',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '適格事業者番号',
        value: 'paymentqualifiedBusinessNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '科目名',
        value: 'paymentCategoryName',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '支払金額(税別)',
        value: 'paymentAmountPreTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '支払金額(税込)',
        value: 'paymentAmountWithTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '課税区分',
        value: 'paymentTaxCategory',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '税率',
        value: 'paymentTaxRate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '計上日',
        value: 'paymentRecordingDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '支払予定日',
        value: 'paymentExpected_payment_date',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: 'でんさい/手形',
        value: 'paymentElectronicBill',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '備考',
        value: 'paymentNote',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '更新日時',
        value: 'paymentUpdatedAt',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
    ],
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
