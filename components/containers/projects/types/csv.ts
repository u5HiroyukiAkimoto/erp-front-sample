export type ProjectCsvRow = {
  id: number
  code: string
  name: string
  departmentCode: number | null
  departmentName: string | null
  targetGrossProfitRate: number
  targetOrdinaryProfitRate: number
  isSbRelated: boolean
  createdAt: string
  updatedAt: string
}

export type CsvHeader = {
  title: string
  value?: keyof ProjectCsvRow
  children?: CsvHeader[]
}
