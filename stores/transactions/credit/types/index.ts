// CSVインポート後にテーブルで表示するための最小フィールドセット
// NOTE: API の CreditCsvTargetRecord をそのままキャメルケースにしたもの
export type CreditCsvCompletedData = {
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
  amountPreTax: number
  amountWithTax: number
  interimWipReceivedWithTax: number | null
  interimWipReceivedPreTax: number | null
  interimCompletedWorkWithTax: number | null
  interimCompletedWorkPreTax: number | null
  taxCategory: number
  taxRate: number | null
  taxCode: number
  qualifiedBusinessNumber: string
  invoiceDate: string
  invoiceNumber: number
  acceptanceDate: string
  recordingDate: string
  creditDate: string | null
  expectedCreditDate: string | null
  invoiceType: number
  creditMethod: number
  cashAmountWithTax: number | null
  cashAmountPreTax: number | null
  billAmountWithTax: number | null
  billAmountPreTax: number | null
  billIssueDate: string | null
  billSiteDays: number | null
  billDueDate: string | null
  billRatio: number | null
  billCreditDate: string | null
  employeeId: number
  employeeNumber: number
  employeeLastName: string
  employeeFirstName: string
  email: string
  remarks: string
  // 表示用のソートID（任意）
  viewNumber?: number
}
