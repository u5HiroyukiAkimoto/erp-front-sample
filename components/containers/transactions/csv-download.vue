<script setup lang="ts">
import { useTransactionStore } from '@/stores/transactions'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)
const typedTransactions = computed<UiTransactionsTableItem[]>(
  () => processedTransactions.value
)

export type CsvHeader = {
  title: string
  value?: string
  children?: CsvHeader[]
}
const headers: CsvHeader[] = [
  { title: '入/出', value: 'type' },
  { title: '部門', value: 'department' },
  { title: 'プロジェクト名', value: 'project' },
  { title: 'サイトID', value: 'siteId' },
  { title: 'オーダーID', value: 'code' },
  { title: '工事名', value: 'constructionName' },
  {
    title: '入金情報',
    children: [
      { title: '顧客名', value: 'creditSupplierName' },
      { title: '客先の注文書番号', value: 'creditOrderNumber' },
      { title: '請求金額(税別)', value: 'creditInvoiceAmountPreTax' },
      { title: '請求金額(税込)', value: 'creditInvoiceAmountWithTax' },
      { title: '課税区分', value: 'creditTaxCategory' },
      { title: '税率', value: 'creditTaxRate' },
      { title: 'MTI発行した請求書番号', value: 'creditInvoiceNumber' },
      { title: '請求日', value: 'creditInvoiceDate' },
      { title: '検収日', value: 'creditAcceptanceDate' },
      { title: '計上日', value: 'creditRecordingDate' },
      { title: '入金予定日', value: 'creditExpectedPaymentDate' },
      { title: '科目名', value: 'creditCategoryName' },
      { title: 'SB関連工事か否か', value: 'creditIsSbRelated' },
      { title: '出金方法', value: 'creditElectronicBill' },
      { title: '備考', value: 'creditNote' },
      { title: '更新日時', value: 'creditUpdatedAt' },
    ],
  },
  {
    title: '出金情報',
    children: [
      { title: '支払先名', value: 'paymentSupplierName' },
      { title: '適格事業者番号', value: 'paymentQualifiedBusinessNumber' },
      { title: '科目名', value: 'paymentCategoryName' },
      { title: '支払金額(税別)', value: 'paymentAmountPreTax' },
      { title: '支払金額(税込)', value: 'paymentAmountWithTax' },
      { title: '課税区分', value: 'paymentTaxCategory' },
      { title: '税率', value: 'paymentTaxRate' },
      { title: '計上日', value: 'paymentRecordingDate' },
      { title: '支払予定日', value: 'paymentExpectedDate' },
      { title: '支払方法', value: 'paymentElectronicBill' },
      { title: '備考', value: 'paymentNote' },
      { title: '更新日時', value: 'paymentUpdatedAt' },
    ],
  },
]
</script>

<template>
  <UiTransactionsCsvDownload
    :csv-headers="headers"
    :csv-items="typedTransactions"
    filename="入出金一覧"
  />
</template>
