import type { SitesTableItem } from '@/components/containers/sites/types/table'

export type CsvHeader = {
  title: string
  value?: keyof SitesTableItem
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: 'サイトID', value: 'code' },
  { title: '作成日', value: 'created_at' },
  { title: '更新日', value: 'updated_at' },
] as const
