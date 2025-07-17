<script setup lang="ts">
import { CSV_HEADER, type CsvHeader } from '~/constants/suppliers/csv'
import { useTableFormatters } from '~/composables/use-common-formatting-data'
import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const items: SuppliersTableItem[] = [
  {
    id: 1,
    code: 11111,
    name: '取引先名1',
    qualified_business_number: '1234567890',
    cost_type: '材料費',
    monthly_debit_day: 1,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 11111,
    name: '取引先名1',
    qualified_business_number: '1234567890',
    cost_type: '材料費',
    monthly_debit_day: 1,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]

const { formatDateTime, formatTextOrDash } = useTableFormatters()

const formatterMap = {
  id: formatTextOrDash,
  code: formatTextOrDash,
  name: formatTextOrDash,
  qualified_business_number: formatTextOrDash,
  cost_type: formatTextOrDash,
  monthly_debit_day: formatTextOrDash,
  created_at: formatDateTime,
  updated_at: formatDateTime,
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
  if (!items.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row, keys } = buildCsvHeader(CSV_HEADER)

  const rowData = items.map((item) =>
    keys.map((key) => {
      const k = key as keyof typeof formatterMap
      const value = item[k as keyof SuppliersTableItem]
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
  link.download = '取引先マスター 一覧' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn color="primary" :disabled="!items.length" @click="download">
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
