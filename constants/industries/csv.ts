import type { IndustryData } from '@/stores/industries/types'

export type CsvHeader = {
  title: string
  value?: keyof IndustryData
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '建設業種ID', value: 'code' },
  { title: '建設業種名', value: 'name' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
