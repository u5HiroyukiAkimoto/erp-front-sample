import type { ReportsData } from '@/components/containers/reports/types/index'

export type CsvHeader = {
  title: string
  value?: keyof ReportsData
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '部門ID', value: 'code' },
  { title: '部門名', value: 'name' },
  { title: '部門略称', value: 'abbreviation' },
  { title: '拠点名', value: 'branchCode' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
