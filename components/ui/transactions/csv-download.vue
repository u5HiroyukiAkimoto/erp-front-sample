<script setup lang="ts">
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'
import type { CsvHeader } from '@/components/containers/transactions/csv-download.vue'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import Papa from 'papaparse'
import dayjs from 'dayjs'

type Props = {
  csvHeaders: CsvHeader[]
  csvItems: UiTransactionsTableItem[]
  filename: string
}
const { csvHeaders, csvItems, filename } = defineProps<Props>()

const buildCsvHeader = (csvHeaders: CsvHeader[]) => {
  const row1: string[] = []
  const row2: string[] = []
  const keys: string[] = []

  csvHeaders.forEach((col) => {
    if (col.children && col.children.length > 0) {
      row1.push(col.title, ...Array(col.children.length - 1).fill(''))
      col.children.forEach((child) => {
        row2.push(child.title)
        if (child.value) keys.push(child.value)
      })
    } else {
      row1.push('')
      row2.push(col.title)
      if (col.value) keys.push(col.value)
    }
  })

  return { row1, row2, keys }
}

const makeDownloadDate = () => {
  return dayjs().format('YYYY_MM_DD_HH_mm')
}

const { showError } = useSnackbarStore()

const download = () => {
  if (!csvItems.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row1, row2, keys } = buildCsvHeader(csvHeaders)

  const rowData = csvItems.map((item) =>
    keys.map((key) => item[key as keyof UiTransactionsTableItem] ?? '')
  )
  const csvData = [row1, row2, ...rowData]
  const csv = Papa.unparse(csvData, { header: false, skipEmptyLines: true })

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = filename + '_' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn
    color="primaryDark"
    text="CSVダウンロード"
    :disabled="!csvItems.length"
    @click="download"
  >
    <template #prepend>
      <v-icon icon="mdi-download" color="white" />
    </template>
  </v-btn>
</template>
