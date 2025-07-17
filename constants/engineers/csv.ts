import type { EngineersTableItem } from '@/components/containers/engineers/types/table'

export type CsvHeader = {
  title: string
  value?: keyof EngineersTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '技術者ID', value: 'code' },
  { title: '技術者名', value: 'name' },
  { title: '作成日', value: 'created_at' },
  { title: '更新日', value: 'updated_at' },
] as const
