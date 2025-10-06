<script setup lang="ts">
import { CSV_HEADER, type CsvHeader } from '~/constants/locations/csv'
import { useTableFormatters } from '~/composables/use-common-formatting-data'
import type { LocationData } from '@/stores/locations/types'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const location = useLocationStore()
const { locations } = storeToRefs(location)

const { formatDateTime, formatTextOrDash } = useTableFormatters()

const formatterMap = {
  id: formatTextOrDash,
  code: formatTextOrDash,
  name: formatTextOrDash,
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
  if (!locations.value.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row, keys } = buildCsvHeader(CSV_HEADER)

  const rowData = locations.value.map((item) =>
    keys.map((key) => {
      const k = key as keyof typeof formatterMap
      const value = item[k as keyof LocationData]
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
  link.download = '拠点マスター 一覧' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn color="primary" :disabled="!locations.length" @click="download">
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
