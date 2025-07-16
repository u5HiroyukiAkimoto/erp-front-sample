import type { DepartmentsTableItem } from '@/components/containers/departments/types/table'

export type CsvHeader = {
  title: string
  value?: keyof DepartmentsTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '部門コード', value: 'code' },
  { title: '部門名', value: 'name' },
  { title: '部門略称（表示用）', value: 'abbreviation' },
  { title: '作成日', value: 'created_at' },
  { title: '更新日', value: 'updated_at' },
] as const
