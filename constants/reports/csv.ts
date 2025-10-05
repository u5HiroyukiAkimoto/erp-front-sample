import type { ReportsData } from '@/components/containers/reports/types/index'

export type CsvHeader = {
  title: string
  value?: keyof ReportsData
  children?: CsvHeader[]
}

export const CSV_HEADER: CsvHeader[] = [
  { title: '完成未成工事ID', value: 'isDone' },
  { title: 'プロジェクト名', value: 'projectName' },
  { title: 'オーダーID', value: 'orderCode' },
  { title: '工事名', value: 'orderName' },
  { title: '売上金額（税別）', value: 'salesAmount' },
  { title: '当月発生（外注費）', value: 'outsourcingCost' },
  { title: '累計（外注費）', value: 'outsourcingCumulative' },
  { title: '当月発生（材料費）', value: 'materialCost' },
  { title: '累計（材料費）', value: 'materialCumulative' },
  { title: '差益', value: 'profitMargin' },
  { title: '検収予定日', value: 'scheduledInspectionDate' },
  { title: '備考', value: 'remarks' },
] as const
