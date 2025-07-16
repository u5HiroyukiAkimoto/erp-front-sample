import type { ProjectsTableItem } from '@/components/containers/projects/types/table'

export type CsvHeader = {
  title: string
  value?: keyof ProjectsTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: 'プロジェクトID', value: 'code' },
  { title: '取引先名', value: 'name' },
  { title: '部門ID', value: 'departmentCode' },
  { title: '部門名', value: 'departmentName' },
  { title: '作成日', value: 'created_at' },
  { title: '更新日', value: 'updated_at' },
] as const
