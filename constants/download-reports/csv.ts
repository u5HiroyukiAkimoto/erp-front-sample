import type {
  ReportDebitData,
  ReportCreditData,
} from '@/stores/download-reports/types'

export type CsvDebitHeader = {
  title: string
  value?: keyof ReportDebitData['details'][number]
}

export type CsvCreditHeader = {
  title: string
  value?: keyof ReportCreditData['details'][number]
}

export const CSV_DEBIT_HEADER: CsvDebitHeader[] = [
  { title: 'No', value: 'no' },
  { title: '部門名', value: 'departmentName' },
  { title: '互助会加入', value: 'hasMutualAid' },
  { title: '科目名', value: 'categoryName' },
  { title: '支払先', value: 'supplierName' },
  { title: '業者請求額（税込）', value: 'amountWithTax' },
  { title: '相殺金額', value: 'offsetAmount' },
  { title: '互助会費', value: 'mutualAidAmount' },
  { title: '差引支払金額', value: 'subtractedAmount' },
  { title: '支払予定日', value: 'expectedDebitDate' },
  { title: '備考', value: 'remarks' },
] as const

export const CSV_CREDIT_HEADER: CsvCreditHeader[] = [
  { title: 'No', value: 'no' },
  { title: '部門名', value: 'departmentName' },
  { title: '会社名', value: 'supplierName' },
  { title: 'MTI請求額（税込）', value: 'amountWithTax' },
  { title: '入金予定日', value: 'expectedCreditDate' },
  { title: '備考', value: 'remarks' },
] as const
