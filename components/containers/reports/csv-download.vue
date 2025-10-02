<script setup lang="ts">
import { CSV_HEADER, type CsvHeader } from '~/constants/reports/csv'
import { useTableFormatters } from '~/composables/use-common-formatting-data'
import type { ReportsData } from '@/components/containers/reports/types/index'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)

const { formatTextOrDash } = useTableFormatters()
const { formatBooleanText } = useTableReportFormatters()

const formatterMap = {
  isDone: formatBooleanText,
  projectName: formatTextOrDash,
  orderCode: formatTextOrDash,
  orderName: formatTextOrDash,
  salesAmount: formatTextOrDash,
  outsourcingCost: formatTextOrDash,
  outsourcingCumulative: formatTextOrDash,
  materialCost: formatTextOrDash,
  materialCumulative: formatTextOrDash,
  profitMargin: formatTextOrDash,
  scheduledInspectionDate: formatTextOrDash,
  remarks: formatTextOrDash,
}

const buildCsvHeader = (header: CsvHeader[]) => {
  const row: string[] = []
  const keys: string[] = []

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
  if (!reports.value.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row, keys } = buildCsvHeader(CSV_HEADER)

  const rowData = reports.value.map((item) =>
    keys.map((key) => {
      const k = key as keyof typeof formatterMap
      const value = item[k as keyof ReportsData]
      const formatter = formatterMap[k]
      return formatter ? formatter(value as never) : value ?? ''
    })
  )

  const csvData = [row, ...rowData]
  const csv = Papa.unparse(csvData, { header: false, skipEmptyLines: true })

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = '完成未成報告書 一覧' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn color="primary" :disabled="!reports.length" @click="download">
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
