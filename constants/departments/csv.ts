import type { DepartmentData } from '@/stores/departments/types'

export type CsvHeader = {
  title: string
  value?: keyof DepartmentData
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '部門ID', value: 'code' },
  { title: '部門名', value: 'name' },
  { title: '部門略称', value: 'abbreviation' },
  { title: '拠点コード', value: 'branchCode' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
