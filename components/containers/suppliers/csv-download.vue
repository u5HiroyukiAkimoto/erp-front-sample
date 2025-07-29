<script setup lang="ts">
import { CSV_HEADER, type CsvHeader } from '~/constants/suppliers/csv'
import type { SupplierData } from '@/stores/suppliers/types'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const supplierStore = useSupplierStore()
const { suppliers } = storeToRefs(supplierStore)

const { formatAccountType, formatSupplierType } = useTableSupplierFormatters()
const { formatDateTime, formatTextOrDash, formatBooleanCircle } =
  useTableFormatters()

const formatterMap = {
  id: formatTextOrDash,
  code: formatTextOrDash,
  name: formatTextOrDash,
  supplierTypeId: formatSupplierType,
  jdlRegisteredName: formatTextOrDash,
  bankName: formatTextOrDash,
  bankCode: formatTextOrDash,
  branchName: formatTextOrDash,
  branchCode: formatTextOrDash,
  accountType: formatAccountType,
  accountNumber: formatTextOrDash,
  accountHolderKana: formatTextOrDash,
  phoneNumber: formatTextOrDash,
  address: formatTextOrDash,
  qualifiedBusinessNumber: formatTextOrDash,
  monthlyDebitDay: formatTextOrDash,
  hasMutualAid: formatBooleanCircle,
  remarks: formatTextOrDash,
  createdAt: formatDateTime,
  updatedAt: formatDateTime,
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
  if (!suppliers.value.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const { row, keys } = buildCsvHeader(CSV_HEADER)

  const rowData = suppliers.value.map((supplier) =>
    keys.map((key) => {
      const k = key as keyof typeof formatterMap
      const value = supplier[k as keyof SupplierData]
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
  <v-btn color="primary" :disabled="!suppliers.length" @click="download">
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
