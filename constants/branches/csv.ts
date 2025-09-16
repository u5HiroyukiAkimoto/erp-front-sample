import type { BranchesData } from '@/stores/branches/types'

export type CsvHeader = {
  title: string
  value?: keyof BranchesData
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '拠点コード', value: 'code' },
  { title: '拠点名', value: 'name' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
