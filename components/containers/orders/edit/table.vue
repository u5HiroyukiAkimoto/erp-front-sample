<script setup lang="ts">
import type { Item as UiOrdersEditTableItem } from '~/components/ui/orders/edit/table.vue'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

// サンプルデータ（table）
const items: UiOrdersEditTableItem[] = [
  {
    transaction: '入金',
    partnerName: '株式会社XXXX',
    january: '99,999,999',
    february: '99,999,999',
    march: '99,999,999',
    april: '99,999,999',
    may: '99,999,999',
    june: '99,999,999',
    july: '99,999,999',
    august: '99,999,999',
    september: '99,999,999',
    october: '99,999,999',
    november: '99,999,999',
    december: '99,999,999',
  },
  {
    transaction: '入金',
    partnerName: '株式会社XXXX',
    january: '99,999,999',
    february: '99,999,999',
    march: '99,999,999',
    april: '99,999,999',
    may: '99,999,999',
    june: '99,999,999',
    july: '99,999,999',
    august: '99,999,999',
    september: '99,999,999',
    october: '99,999,999',
    november: '99,999,999',
    december: '99,999,999',
  },
  {
    transaction: '入金',
    partnerName: '株式会社XXXX',
    january: '99,999,999',
    february: '99,999,999',
    march: '99,999,999',
    april: '99,999,999',
    may: '99,999,999',
    june: '99,999,999',
    july: '99,999,999',
    august: '99,999,999',
    september: '99,999,999',
    october: '99,999,999',
    november: '99,999,999',
    december: '99,999,999',
  },
]
// サンプルデータ（modal）
const modalItems: TransactionCreditFormData = reactive({
  orderNumber: 'sample0123',
  orderId: 'sample0123',
  branchCode: 'sample0123',
  supplierId: 'sample0123',
  supplierName: 'sample0123',
  constructionName: 'sample0123',
  taxCategory: null,
  taxRate: null,
  amountPreTax: 12345,
  amountWithTax: 12345,
  creditDate: 'sample0123',
  qualifiedBusinessNumber: 'sample0123',
  invoiceNumber: 'sample0123',
  invoiceDate: 'sample0123',
  recordingDate: 'sample0123',
  invoiceType: 'INITIAL',
  categoryId: 12345,
  paymentMethod: [1],
  expectedCreditDate: 'sample0123',
  billIssueDate: 'sample0123',
  siteData: 12345,
  billDueDate: 'sample0123',
  billRatio: 12345,
  acceptanceDate: 'sample0123',
  remarks: 'sample0123',
})

const isModalOpen = ref(false)
// const modalItems = ref<TransactionCreditFormData | null>(null)

const onClickRow = (item: UiOrdersEditTableItem) => {
  console.log(item)
  isModalOpen.value = true
}
</script>
<template>
  <UiOrdersEditTable :items @click="onClickRow" />
  <UiTransactionsCreditCsvModal
    v-model:is-open="isModalOpen"
    :open-data="modalItems"
  />
  <!-- <UiTransactionsDebitCsvModal
    v-model:is-open="isDebitsModalOpen"
    :open-data="debitData"
  /> -->
</template>
