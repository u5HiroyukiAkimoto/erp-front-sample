<script setup lang="ts">
import { CSV_HEADER, type CsvHeader } from '~/constants/transactions/csv'
import { useTransactionStore } from '@/stores/transactions'
import { useTableFormatters } from '~/composables/use-common-formatting-data'
import { useTableTransactionFormatters } from '~/composables/transactions/table/use-formatting-data'
import type { TransactionsTableItem } from '~/components/containers/transactions/types/table'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)

const { formatTaxCategory, formatTaxRate, formatPaymentMethod } =
  useTableTransactionFormatters()

const { formatBooleanCircle, formatDateTime, formatDate, formatTextOrDash } =
  useTableFormatters()

const formatterMap = {
  departmentCode: formatTextOrDash,
  department: formatTextOrDash,
  project: formatTextOrDash,
  projectCode: formatTextOrDash,
  code: formatTextOrDash,
  constructionName: formatTextOrDash,
  siteId: formatTextOrDash,
  creditOrderNumber: formatTextOrDash,
  creditSupplierId: formatTextOrDash,
  creditSupplierName: formatTextOrDash,
  creditCategoryId: formatTextOrDash,
  creditCategoryCode: formatTextOrDash,
  creditCategoryName: formatTextOrDash,
  creditIsSbRelated: formatBooleanCircle,
  creditQualifiedBusinessNumber: formatTextOrDash,
  creditInvoiceAmountPreTax: formatTextOrDash,
  creditInvoiceAmountWithTax: formatTextOrDash,
  creditInterimWipReceivedWithTax: formatTextOrDash,
  creditInterimWipReceivedPreTax: formatTextOrDash,
  creditInterimCompletedWorkWithTax: formatTextOrDash,
  creditInterimCompletedWorkPreTax: formatTextOrDash,
  creditCashAmountWithTax: formatTextOrDash,
  creditCashAmountPreTax: formatTextOrDash,
  creditBillAmountWithTax: formatTextOrDash,
  creditBillAmountPreTax: formatTextOrDash,
  creditTaxCategory: formatTaxCategory,
  creditTaxRate: formatTaxRate,
  creditRecordingDate: formatDate,
  creditInvoiceDate: formatDate,
  creditInvoiceNumber: formatTextOrDash,
  creditInvoiceType: formatTextOrDash,
  creditBranchCode: formatTextOrDash,
  creditAcceptanceDate: formatDate,
  creditExecutedPaymentDate: formatDate,
  creditExpectedPaymentDate: formatDate,
  creditElectronicBill: formatPaymentMethod,
  creditBillIssueDate: formatDate,
  creditBillSiteDays: formatTextOrDash,
  creditBillDueDate: formatDate,
  creditBillRatio: formatTextOrDash,
  creditEmployeeId: formatTextOrDash,
  creditEmployeeNumber: formatTextOrDash,
  creditLastName: formatTextOrDash,
  creditFirstName: formatTextOrDash,
  creditEmail: formatTextOrDash,
  creditNote: formatTextOrDash,
  creditUpdatedAt: formatDateTime,
  paymentOrderNumber: formatTextOrDash,
  paymentSupplierName: formatTextOrDash,
  paymentSupplierId: formatTextOrDash,
  paymentCategoryId: formatTextOrDash,
  paymentCategoryCode: formatTextOrDash,
  paymentCategoryName: formatTextOrDash,
  paymentIsSbRelated: formatBooleanCircle,
  paymentQualifiedBusinessNumber: formatTextOrDash,
  paymentAmountPreTax: formatTextOrDash,
  paymentAmountWithTax: formatTextOrDash,
  paymentTaxCategory: formatTaxCategory,
  paymentTaxRate: formatTaxRate,
  paymentRecordingDate: formatDate,
  paymentInvoiceIssueDate: formatDate,
  paymentInvoiceNumber: formatTextOrDash,
  paymentExecutedDate: formatDate,
  paymentExpectedDate: formatDate,
  paymentBillIssueDate: formatDate,
  paymentBillSiteDays: formatTextOrDash,
  paymentBillDueDate: formatDate,
  paymentBillRatio: formatTextOrDash,
  paymentEmployeeId: formatTextOrDash,
  paymentEmployeeNumber: formatTextOrDash,
  paymentLastName: formatTextOrDash,
  paymentFirstName: formatTextOrDash,
  paymentEmail: formatTextOrDash,
  paymentNote: formatTextOrDash,
  paymentUpdatedAt: formatDateTime,
}

const buildCsvHeader = (header: CsvHeader[]) => {
  const row1: string[] = []
  const row2: string[] = []
  const keys: string[] = []
  const titles: string[] = []

  header.forEach((col) => {
    if (col.children && col.children.length > 0) {
      row1.push(col.title, ...Array(col.children.length - 1).fill(''))
      col.children.forEach((child) => {
        row2.push(child.title)
        titles.push(child.title) // 子のタイトル
        if (child.value) keys.push(child.value)
      })
    } else {
      row1.push('')
      row2.push(col.title)
      titles.push(col.title) // 親のタイトル
      if (col.value) keys.push(col.value)
    }
  })

  return { row1, row2, keys, titles }
}

const makeDownloadDate = () => {
  return dayjs().format('YYYY_MM_DD_HH_mm')
}

const { showError } = useSnackbarStore()

const download = () => {
  if (!processedTransactions.value.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row1, row2, keys, titles } = buildCsvHeader(CSV_HEADER)

  const rowData = processedTransactions.value.map((item) =>
    keys.map((key, i) => {
      const title = titles[i] // 対応するタイトルを取得
      const k = key as keyof typeof formatterMap
      const value = item[k as keyof TransactionsTableItem]

      // 通常formatterを取得
      let formatter = formatterMap[k]

      // 🌟 イレギュラー条件
      if (['課税区分', '税区分'].includes(title)) {
        formatter = formatTextOrDash
      }

      return formatter ? formatter(value as never) : value ?? ''
    })
  )

  const csvData = [row1, row2, ...rowData]
  const csv = Papa.unparse(csvData, { header: false, skipEmptyLines: true })

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = '入出金 登録情報 一覧' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn
    color="primary"
    :disabled="!processedTransactions.length"
    @click="download"
  >
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
