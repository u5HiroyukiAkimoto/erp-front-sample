<script setup lang="ts">
import {
  CSV_CREDIT_HEADER,
  type CsvCreditHeader,
} from '~/constants/download-reports/csv'
import type { ReportCreditData } from '@/stores/download-reports/types'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const reportCreditStore = useReportCreditStore()
const { reportCredits } = storeToRefs(reportCreditStore)

const { formatDate, formatTextOrDash, formatAmount } = useTableFormatters()

const formatterMap = {
  no: formatTextOrDash,
  departmentName: formatTextOrDash,
  supplierName: formatTextOrDash,
  amountWithTax: formatAmount,
  expectedCreditDate: formatDate,
  remarks: formatTextOrDash,
}

const buildCsvHeader = (header: CsvCreditHeader[]) => {
  const row: string[] = []
  const keys: (keyof ReportCreditData['details'][number])[] = []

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
  if (!reportCredits.value.details.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row, keys } = buildCsvHeader(CSV_CREDIT_HEADER)

  const rowData = reportCredits.value.details.map((item) =>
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
      summaryRow.push(formatAmount(reportCredits.value.summary.amountWithTax))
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
  link.download = '入金先一覧報告書_' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn
    color="primary"
    :disabled="!reportCredits.details.length"
    @click="download"
  >
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
