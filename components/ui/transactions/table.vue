<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

export type Item = {
  id: string
  type: '入金' | '出金'
  departmentId: string
  departmentCode: string
  department: string
  projectId: string
  project: string
  projectCode: string
  orderId: string
  code: string
  constructionName: string
  siteId: string
  siteCode: string
  creditOrderNumber: string
  creditSupplierId: string
  creditSupplierName: string
  creditCategoryId: string
  creditCategoryCode: string
  creditCategoryName: string
  creditIsSbRelated: string
  creditQualifiedBusinessNumber: string
  creditInvoiceAmountPreTax: string
  creditInvoiceAmountWithTax: string
  creditTaxCategory: string
  creditTaxRate: string
  creditRecordingDate: string
  creditInvoiceDate: string
  creditInvoiceNumber: string
  creditInvoiceType: string
  creditBranchCode: string
  creditAcceptanceDate: string
  creditExecutedPaymentDate: string
  creditExpectedPaymentDate: string
  creditElectronicBill: string
  creditBillIssueDate: string
  creditBillSiteDays: string
  creditBillDueDate: string
  creditBillRatio: string
  creditEmployeeId: string
  creditEmployeeNumber: string
  creditLastName: string
  creditFirstName: string
  creditEmail: string
  creditNote: string
  creditUpdatedAt: string
  paymentOrderNumber: string
  paymentSupplierName: string
  paymentSupplierId: string
  paymentCategoryId: string
  paymentCategoryCode: string
  paymentCategoryName: string
  paymentIsSbRelated: string
  paymentQualifiedBusinessNumber: string
  paymentAmountPreTax: string
  paymentAmountWithTax: string
  paymentTaxCategory: string
  paymentTaxRate: string
  paymentRecordingDate: string
  paymentInvoiceIssueDate: string
  paymentInvoiceNumber: string
  paymentExecutedDate: string
  paymentExpectedDate: string
  paymentElectronicBill: string
  paymentBillIssueDate: string
  paymentBillSiteDays: string
  paymentBillDueDate: string
  paymentBillRatio: string
  paymentEmployeeId: string
  paymentEmployeeNumber: string
  paymentLastName: string
  paymentFirstName: string
  paymentEmail: string
  paymentNote: string
  paymentUpdatedAt: string
}

type Props = {
  items: Item[]
  perPage: number
  loading: boolean
}

type Emit = {
  click: [
    params: {
      type: UiTransactionsTableItem['type']
      id: UiTransactionsTableItem['id']
    }
  ]
}

const { items, perPage, loading } = defineProps<Props>()
const emit = defineEmits<Emit>()

// テーブルのカラム定義
const headers = [
  {
    title: '入/出',
    value: 'type',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '部門',
    value: 'department',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'プロジェクト名',
    value: 'project',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'サイトID',
    value: 'siteCode',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'オーダーID',
    value: 'code',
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
    title: '入金情報',
    align: 'center',
    headerProps: {
      class:
        '!bg-primary-ldark text-nowrap !border-l border-gray-300 !border-separate !left-auto',
    },
    children: [
      {
        title: '顧客名',
        value: 'creditSupplierName',
        sortable: true,
        headerProps: {
          class:
            '!bg-primary-ldark text-nowrap !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '客先の注文書番号',
        value: 'creditOrderNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '請求金額(税別)',
        value: 'creditInvoiceAmountPreTax',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '請求金額(税込)',
        value: 'creditInvoiceAmountWithTax',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '課税区分',
        value: 'creditTaxCategory',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '税率',
        value: 'creditTaxRate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: 'MTI発行した請求書番号',
        value: 'creditInvoiceNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '請求日',
        value: 'creditInvoiceDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '検収日',
        value: 'creditAcceptanceDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '計上日',
        value: 'creditRecordingDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '入金予定日',
        value: 'creditExpectedPaymentDate',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '科目名',
        value: 'creditCategoryName',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: 'SB関連工事か否か',
        value: 'creditIsSbRelated',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '入金方法',
        value: 'creditElectronicBill',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '備考',
        value: 'creditNote',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
      {
        title: '更新日時',
        value: 'creditUpdatedAt',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
      },
    ],
  },
  {
    title: '出金情報',
    align: 'center',
    headerProps: {
      class:
        '!bg-primary-light text-nowrap !border-l border-gray-300 !border-separate !left-auto',
    },
    children: [
      {
        title: '支払先名',
        value: 'paymentSupplierName',
        sortable: true,
        headerProps: {
          class:
            '!bg-primary-light text-nowrap !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '適格事業者番号',
        value: 'paymentQualifiedBusinessNumber',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '科目名',
        value: 'paymentCategoryName',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払金額(税別)',
        value: 'paymentAmountPreTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払金額(税込)',
        value: 'paymentAmountWithTax',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '課税区分',
        value: 'paymentTaxCategory',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '税率',
        value: 'paymentTaxRate',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '計上日',
        value: 'paymentRecordingDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払予定日',
        value: 'paymentExpectedDate',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '支払方法',
        value: 'paymentElectronicBill',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '備考',
        value: 'paymentNote',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
      {
        title: '更新日時',
        value: 'paymentUpdatedAt',
        sortable: true,
        headerProps: { class: '!bg-primary-light text-nowrap' },
      },
    ],
  },
] as const

const onClickSelect = (e: Event, row: { item: Item }) => {
  const params: {
    type: UiTransactionsTableItem['type']
    id: UiTransactionsTableItem['id']
  } = { type: row.item.type, id: `${row.item.id}` }
  emit('click', params)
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
    class="max-h-[600px]"
    hover
    fixed-header
    item-selectable
    hide-default-footer
    no-data-text="データがありません"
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
    <template #[`item.type`]="{ item }">
      <v-chip
        :color="item.type === '入金' ? 'success' : 'error'"
        class="text-capitalize"
      >
        {{ item.type }}
      </v-chip>
    </template>

    <template #[`item.creditNote`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.creditNote }}</span>
    </template>
    <template #[`item.paymentNote`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.paymentNote }}</span>
    </template>
  </v-data-table>
</template>
