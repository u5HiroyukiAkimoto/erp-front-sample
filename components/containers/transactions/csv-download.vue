<script setup lang="ts">
import { CSV_HEADER, type CsvHeader } from '~/constants/transactions/csv'
import { useTransactionStore } from '@/stores/transactions'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)

const buildCsvHeader = (header: CsvHeader[]) => {
  const row1: string[] = []
  const row2: string[] = []
  const keys: string[] = []

  header.forEach((col) => {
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
  if (!processedTransactions.value.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row1, row2, keys } = buildCsvHeader(CSV_HEADER)

  const rowData = processedTransactions.value.map((item) =>
    keys.map((key) => item[key as keyof UiTransactionsTableItem] ?? '')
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
    color="primaryDark"
    text="CSVダウンロード"
    :disabled="!processedTransactions.length"
    @click="download"
  >
    <template #prepend>
      <v-icon icon="mdi-download" color="white" />
    </template>
  </v-btn>
</template>
