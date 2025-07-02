<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { useTableFormatters } from '@/composables/use-formatting-data'
import type { InvoiceType } from '@/components/containers/transactions/types'
import type {
  TaxRate,
  DebitTaxCategory,
  CreditTaxCategory,
  PaymentCategory,
} from '~/stores/transactions/types/api'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

export type Item = {
  id: string
  type: '入金' | '出金'
  departmentId: number
  departmentCode: number | string
  department: string
  projectId: number
  project: string
  projectCode: string
  orderId: number
  code: string
  constructionName: string
  siteId: number
  siteCode: string
  creditOrderNumber: string | null
  creditSupplierId: number | null
  creditSupplierName: string | null
  creditCategoryId: number | null
  creditCategoryCode: number | null
  creditCategoryName: string | null
  creditIsSbRelated: boolean | null // 〇:✕
  creditQualifiedBusinessNumber: string | null
  creditInvoiceAmountPreTax: number | null // .toLocaleString()
  creditInvoiceAmountWithTax: number | null // .toLocaleString()
  creditTaxCategory: CreditTaxCategory | null
  creditTaxRate: TaxRate | null
  creditRecordingDate: string | null
  creditInvoiceDate: string | null
  creditInvoiceNumber: string | null
  creditInvoiceType: InvoiceType | null
  creditBranchCode: string | null
  creditAcceptanceDate: string | null
  creditExecutedPaymentDate: string | null
  creditExpectedPaymentDate: string | null
  creditElectronicBill: PaymentCategory | null
  creditBillIssueDate: string | null
  creditBillSiteDays: number | null
  creditBillDueDate: string | null
  creditBillRatio: number | null
  creditEmployeeId: number | null
  creditEmployeeNumber: number | null
  creditLastName: string | null
  creditFirstName: string | null
  creditEmail: string | null
  creditNote: string | null
  creditUpdatedAt: string | null // !null => dayjs(c.updated_at).format('YYYY/MM/DD HH:mm')
  paymentOrderNumber: string | null
  paymentSupplierName: string | null
  paymentSupplierId: number | null
  paymentCategoryId: number | null
  paymentCategoryCode: number | null
  paymentCategoryName: string | null
  paymentIsSbRelated: boolean | null // 〇:✕
  paymentQualifiedBusinessNumber: string | null
  paymentAmountPreTax: number | null // .toLocaleString()
  paymentAmountWithTax: number | null // .toLocaleString()
  paymentTaxCategory: DebitTaxCategory | null
  paymentTaxRate: TaxRate | null
  paymentRecordingDate: string | null
  paymentInvoiceIssueDate: string | null
  paymentInvoiceNumber: string | null
  paymentExecutedDate: string | null
  paymentExpectedDate: string | null
  paymentElectronicBill: PaymentCategory | null
  paymentBillIssueDate: string | null
  paymentBillSiteDays: number | null
  paymentBillDueDate: string | null
  paymentBillRatio: number | null
  paymentEmployeeId: number | null
  paymentEmployeeNumber: number | null
  paymentLastName: string | null
  paymentFirstName: string | null
  paymentEmail: string | null
  paymentNote: string | null
  paymentUpdatedAt: string | null // !null => dayjs(d.updated_at).format('YYYY/MM/DD HH:mm')
  createdAt: string
  viewNumber: number // ソート用のid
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
const {
  formatDate,
  formatDateTime,
  formatAmount,
  formatBooleanCircle,
  formatTaxCategory,
  formatTaxRate,
  formatPaymentMethod,
  formatTextOrDash,
} = useTableFormatters()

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
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'constructionName',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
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
    :item-value="'viewNumber'"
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

    <template #[`item.department`]="{ item }"
      >{{ formatTextOrDash(item.department) }}
    </template>

    <template #[`item.project`]="{ item }"
      >{{ formatTextOrDash(item.project) }}
    </template>

    <template #[`item.siteCode`]="{ item }"
      >{{ formatTextOrDash(item.siteCode) }}
    </template>

    <template #[`item.code`]="{ item }"
      >{{ formatTextOrDash(item.code) }}
    </template>

    <template #[`item.constructionName`]="{ item }"
      >{{ formatTextOrDash(item.constructionName) }}
    </template>

    <template #[`item.creditSupplierName`]="{ item }"
      >{{ formatTextOrDash(item.creditSupplierName) }}
    </template>

    <template #[`item.creditOrderNumber`]="{ item }"
      >{{ formatTextOrDash(item.creditOrderNumber) }}
    </template>

    <template #[`item.creditInvoiceAmountPreTax`]="{ item }"
      >{{ formatAmount(item.creditInvoiceAmountPreTax) }}
    </template>

    <template #[`item.creditInvoiceAmountWithTax`]="{ item }"
      >{{ formatAmount(item.creditInvoiceAmountWithTax) }}
    </template>

    <template #[`item.creditTaxCategory`]="{ item }"
      >{{ formatTaxCategory(item.creditTaxCategory) }}
    </template>

    <template #[`item.creditTaxRate`]="{ item }"
      >{{ formatTaxRate(item.creditTaxRate) }}
    </template>

    <template #[`item.creditInvoiceNumber`]="{ item }"
      >{{ formatTextOrDash(item.creditInvoiceNumber) }}
    </template>

    <template #[`item.creditInvoiceDate`]="{ item }"
      >{{ formatDate(item.creditInvoiceDate) }}
    </template>

    <template #[`item.creditAcceptanceDate`]="{ item }"
      >{{ formatDate(item.creditAcceptanceDate) }}
    </template>

    <template #[`item.creditRecordingDate`]="{ item }"
      >{{ formatDate(item.creditRecordingDate) }}
    </template>

    <template #[`item.creditExpectedPaymentDate`]="{ item }"
      >{{ formatDate(item.creditExpectedPaymentDate) }}
    </template>

    <template #[`item.creditCategoryName`]="{ item }"
      >{{ formatTextOrDash(item.creditCategoryName) }}
    </template>

    <template #[`item.creditIsSbRelated`]="{ item }"
      >{{ formatBooleanCircle(item.creditIsSbRelated) }}
    </template>

    <template #[`item.creditElectronicBill`]="{ item }"
      >{{ formatPaymentMethod(item.creditElectronicBill) }}
    </template>

    <template #[`item.creditNote`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.creditNote }}</span>
    </template>

    <template #[`item.creditUpdatedAt`]="{ item }"
      >{{ formatDateTime(item.creditUpdatedAt) }}
    </template>

    <template #[`item.paymentSupplierName`]="{ item }"
      >{{ formatTextOrDash(item.paymentSupplierName) }}
    </template>

    <template #[`item.paymentQualifiedBusinessNumber`]="{ item }"
      >{{ formatTextOrDash(item.paymentQualifiedBusinessNumber) }}
    </template>

    <template #[`item.paymentCategoryName`]="{ item }"
      >{{ formatTextOrDash(item.paymentCategoryName) }}
    </template>

    <template #[`item.paymentAmountPreTax`]="{ item }"
      >{{ formatAmount(item.paymentAmountPreTax) }}
    </template>

    <template #[`item.paymentAmountWithTax`]="{ item }"
      >{{ formatAmount(item.paymentAmountWithTax) }}
    </template>

    <template #[`item.paymentTaxCategory`]="{ item }"
      >{{ formatTaxCategory(item.paymentTaxCategory) }}
    </template>

    <template #[`item.paymentTaxRate`]="{ item }"
      >{{ formatTaxRate(item.paymentTaxRate) }}
    </template>

    <template #[`item.paymentRecordingDate`]="{ item }"
      >{{ formatDate(item.paymentRecordingDate) }}
    </template>

    <template #[`item.paymentExpectedDate`]="{ item }"
      >{{ formatDate(item.paymentExpectedDate) }}
    </template>

    <template #[`item.paymentElectronicBill`]="{ item }"
      >{{ formatPaymentMethod(item.paymentElectronicBill) }}
    </template>

    <template #[`item.paymentNote`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.paymentNote }}</span>
    </template>

    <template #[`item.paymentUpdatedAt`]="{ item }"
      >{{ formatDateTime(item.paymentUpdatedAt) }}
    </template>
  </v-data-table>
</template>
