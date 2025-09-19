// CSVインポート後にテーブルで表示するための最小フィールドセット - 出金
export type DebitCsvCompletedData = {
  id: number

  supplierId: number
  supplierName: string
  orderId: number
  orderCode: string
  orderName: string
  categoryId: number
  categoryCode: number
  categoryName: string
  orderNumber: string

  amountPreTax: number
  amountWithTax: number
  taxCategory: DebitTaxCategory
  taxRate: TaxRate | null
  taxCode: number

  qualifiedBusinessNumber: string
  invoiceIssueDate: string
  invoiceNumber: number
  recordingDate: string
  debitDate: string | null
  expectedDebitDate: string | null
  debitMethod: number[]

  billIssueDate: string | null
  billSiteDays: number | null
  billDueDate: string | null
  billRatio: number | null

  employeeId: number
  employeeLastName: string
  employeeFirstName: string

  remarks: string

  viewNumber?: number
}
