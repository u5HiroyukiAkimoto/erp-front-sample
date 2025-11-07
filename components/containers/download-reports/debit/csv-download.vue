<script setup lang="ts">
import {
  CSV_DEBIT_HEADER,
  type CsvDebitHeader,
} from '~/constants/download-reports/csv'
import type { ReportDebitData } from '@/stores/download-reports/types'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const reportDebitStore = useReportDebitStore()
const { reportDebits } = storeToRefs(reportDebitStore)

const { formatDate, formatTextOrDash, formatBooleanCircle, formatAmount } =
  useTableFormatters()

const formatterMap = {
  no: formatTextOrDash,
  departmentName: formatTextOrDash,
  hasMutualAid: formatBooleanCircle,
  categoryName: formatTextOrDash,
  supplierName: formatTextOrDash,
  amountWithTax: formatAmount,
  offsetAmount: formatAmount,
  mutualAidAmount: formatAmount,
  subtractedAmount: formatAmount,
  expectedDebitDate: formatDate,
  remarks: formatTextOrDash,
}

const buildCsvHeader = (header: CsvDebitHeader[]) => {
  const row: string[] = []
  const keys: (keyof ReportDebitData['details'][number])[] = []

  header.forEach((col) => {
    row.push(col.title)
    if (col.value) keys.push(col.value)
  })

  return { row, keys }
}

const makeDownloadDate = () => {
  return dayjs().format('YYYY_MM_DD_HH_mm')
}

const { showError } = useSnackbarStore()

const download = () => {
  if (!reportDebits.value.details.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row, keys } = buildCsvHeader(CSV_DEBIT_HEADER)

  const rowData = reportDebits.value.details.map((item) =>
    keys.map((key) => {
      const k = key as keyof typeof formatterMap
      const value = item[k]
      const formatter = formatterMap[k]
      return formatter ? formatter(value as never) : value ?? ''
    })
  )

  // 🟦 合計行を追加
  const summaryRow: string[] = []
  keys.forEach((key) => {
    if (key === 'amountWithTax') {
      summaryRow.push(formatAmount(reportDebits.value.summary.amountWithTax))
    } else if (key === 'offsetAmount') {
      summaryRow.push(formatAmount(reportDebits.value.summary.offsetAmount))
    } else if (key === 'mutualAidAmount') {
      summaryRow.push(formatAmount(reportDebits.value.summary.mutualAidAmount))
    } else if (key === 'subtractedAmount') {
      summaryRow.push(formatAmount(reportDebits.value.summary.subtractedAmount))
    } else if (key === 'supplierName') {
      summaryRow.push('合計')
    } else {
      summaryRow.push('')
    }
  })

  const csvData = [row, ...rowData, summaryRow]

  const csv = Papa.unparse(csvData, { header: false, skipEmptyLines: true })
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = '支払先一覧報告書_' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn
    color="primary"
    :disabled="!reportDebits.details.length"
    @click="download"
  >
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
