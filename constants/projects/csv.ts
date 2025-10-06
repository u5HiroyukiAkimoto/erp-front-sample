import type { CsvHeader } from '@/components/containers/projects/types/csv'

export const CSV_HEADER: CsvHeader[] = [
  { title: 'プロジェクトID', value: 'code' },
  { title: 'プロジェクト名', value: 'name' },
  { title: '部門名', value: 'departmentName' },
  { title: '粗利益率', value: 'targetGrossProfitRate' },
  { title: '経常利益率', value: 'targetOrdinaryProfitRate' },
  { title: 'SB工事', value: 'isSbRelated' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
