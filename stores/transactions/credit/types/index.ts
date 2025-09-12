// CSVインポート後にテーブルで表示するための最小フィールドセット
// API の CreditCsvTargetRecord をそのままキャメルケースにしたもの
export type CreditCsvCompletedData = {
  // フロントで付与する連番ID
  id: number

  // オーダー / 工事 情報
  supplierId: number
  supplierName: string
  orderId: number
  orderCode: string
  orderName: string
  categoryId: number
  categoryCode: number
  categoryName: string
  orderNumber: string
  branchCode: string

  // 金額・税関連
  amountPreTax: number
  amountWithTax: number
  interimWipReceivedWithTax: number | null
  interimWipReceivedPreTax: number | null
  interimCompletedWorkWithTax: number | null
  interimCompletedWorkPreTax: number | null
  taxCategory: CreditTaxCategory
  taxRate: TaxRate | null
  taxCode: number

  // 請求・日付関連
  qualifiedBusinessNumber: string
  invoiceDate: string
  invoiceNumber: number
  acceptanceDate: string
  recordingDate: string
  creditDate: string | null
  expectedCreditDate: string | null
  invoiceType: number
  creditMethod: number[]

  // 分割/入金関連
  cashAmountWithTax: number | null
  cashAmountPreTax: number | null
  billAmountWithTax: number | null
  billAmountPreTax: number | null
  billIssueDate: string | null
  billSiteDays: number | null
  billDueDate: string | null
  billRatio: number | null
  billCreditDate: string | null

  // 社員・連絡先
  employeeId: number
  employeeNumber: number
  employeeLastName: string
  employeeFirstName: string
  email: string

  // 備考
  remarks: string

  // 表示用のソートID（任意）
  viewNumber?: number
}
