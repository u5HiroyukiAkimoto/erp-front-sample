import type { IndustriesTableItem } from '@/components/containers/industries/types/table'

export type CsvHeader = {
  title: string
  value?: keyof IndustriesTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '建設業種ID', value: 'code' },
  { title: '建設業種名', value: 'name' },
  { title: '作成日', value: 'created_at' },
  { title: '更新日', value: 'updated_at' },
] as const
