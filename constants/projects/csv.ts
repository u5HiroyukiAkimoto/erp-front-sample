export type ProjectCsvRow = {
  id: number
  code: string
  name: string
  departmentCode: number | null
  departmentName: string | null
  targetGrossProfitRate: number
  targetOrdinaryProfitRate: number
  createdAt: string
  updatedAt: string
}

export type CsvHeader = {
  title: string
  value?: keyof ProjectCsvRow
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: 'プロジェクトID', value: 'code' },
  { title: 'プロジェクト名', value: 'name' },
  { title: '部門名', value: 'departmentName' },
  { title: '粗利益率', value: 'targetGrossProfitRate' },
  { title: '営業利益率', value: 'targetOrdinaryProfitRate' },
  { title: '作成日', value: 'createdAt' },
  { title: '更新日', value: 'updatedAt' },
] as const
