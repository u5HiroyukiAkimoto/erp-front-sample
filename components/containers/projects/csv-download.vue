<script setup lang="ts">
import { CSV_HEADER } from '~/constants/projects/csv'
import type {
  CsvHeader,
  ProjectCsvRow,
} from '@/components/containers/projects/types/csv'
import Papa from 'papaparse'
import dayjs from 'dayjs'

const projectStore = useProjectStore()
const { projects } = storeToRefs(projectStore)

const {
  formatDateTime,
  formatTextOrDash,
  formatPercentage,
  formatBooleanCircle,
} = useTableFormatters()

const formatterMap = {
  id: formatTextOrDash,
  code: formatTextOrDash,
  name: formatTextOrDash,
  departmentCode: formatTextOrDash,
  departmentName: formatTextOrDash,
  targetGrossProfitRate: formatPercentage,
  targetOrdinaryProfitRate: formatPercentage,
  isSbRelated: formatBooleanCircle,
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
  if (!projects.value.length) {
    showError('ダウンロードできるデータがありません', 5000)
    return
  }

  const flatProjects: ProjectCsvRow[] = projects.value.map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    departmentCode: p.department.code,
    departmentName: p.department.name,
    targetGrossProfitRate: p.targetGrossProfitRate,
    targetOrdinaryProfitRate: p.targetOrdinaryProfitRate,
    isSbRelated: p.isSbRelated,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
  }))

  const { row, keys } = buildCsvHeader(CSV_HEADER)

  const rowData = flatProjects.map((item) =>
    keys.map((key) => {
      const k = key as keyof typeof formatterMap
      const value = item[k as keyof ProjectCsvRow]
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
  link.download = 'プロジェクトマスター 一覧' + makeDownloadDate() + '.csv'
  link.click()

  URL.revokeObjectURL(url)
}
</script>

<template>
  <v-btn color="primary" :disabled="!projects.length" @click="download">
    <template #append>
      <v-icon icon="mdi-download" color="primaryDark" />
    </template>
    <span class="text-primary-dark font-bold">CSVダウンロード</span>
  </v-btn>
</template>
