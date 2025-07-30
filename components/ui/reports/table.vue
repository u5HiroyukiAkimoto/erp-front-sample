<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { REPORTS_TABLE_HEADERS } from '~/constants/reports/table'
// import { useTableFormatters } from '~/composables/use-common-formatting-data'
// import { useTableTransactionFormatters } from '~/composables/transactions/table/use-formatting-data'
import type { ReportsTableItem } from '~/components/containers/reports/types/table'

type Props = {
  items: ReportsTableItem[]
  perPage: number
  loading: boolean
}

// type Emit = {
//   click: [
//     params: {
//       type: ReportsTableItem['type']
//       id: ReportsTableItem['id']
//     }
//   ]
// }

const { items, perPage, loading } = defineProps<Props>()
// const emit = defineEmits<Emit>()
// const { formatTaxCategory, formatTaxRate, formatPaymentMethod } =
//   useTableTransactionFormatters()
// const {
//   formatBooleanCircle,
//   formatDateTime,
//   formatDate,
//   formatAmount,
//   formatTextOrDash,
// } = useTableFormatters()

const headers = REPORTS_TABLE_HEADERS

// const onClickSelect = (e: Event, row: { item: TransactionsTableItem }) => {
//   const params: {
//     type: TransactionsTableItem['type']
//     id: TransactionsTableItem['id']
//   } = { type: row.item.type, id: `${row.item.id}` }
//   emit('click', params)
// }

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
    class="max-h-[650px]"
    item-selectable
  >
    <!-- @click:row="onClickSelect" -->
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

    <!-- オーダーID/物件ID -->
    <!-- <template #[`item.code`]="{ item }"
      >{{ formatTextOrDash(item.code) }}
    </template> -->

    <!-- <template #[`item.department`]="{ item }"
      >{{ formatTextOrDash(item.department) }}
    </template>

    <template #[`item.project`]="{ item }"
      >{{ formatTextOrDash(item.project) }}
    </template>

    <template #[`item.siteId`]="{ item }"
      >{{ formatTextOrDash(item.siteId) }}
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
      ><span class="text-right block">{{
        formatAmount(item.creditInvoiceAmountPreTax)
      }}</span>
    </template>

    <template #[`item.creditInvoiceAmountWithTax`]="{ item }"
      ><span class="text-right block">{{
        formatAmount(item.creditInvoiceAmountWithTax)
      }}</span>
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
      ><span class="text-right block">{{
        formatAmount(item.paymentAmountPreTax)
      }}</span>
    </template>

    <template #[`item.paymentAmountWithTax`]="{ item }"
      ><span class="text-right block">{{
        formatAmount(item.paymentAmountWithTax)
      }}</span>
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
    </template> -->
  </v-data-table>
</template>
