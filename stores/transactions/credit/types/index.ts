import type {
  PaymentCategory,
  CreditTaxCategory,
  TaxRate,
} from '~/stores/transactions/types/api'

// CSVインポート後にテーブルで表示するための最小フィールドセット
export type CreditCsvCompletedData = {
  id: number
  // オーダー / 工事 情報
  orderId: number | null
  orderCode: string | null
  constructionName: string | null
  siteId: string | null

  // 請求側（credit）フィールド（components/ui/transactions/csv/credit-table.vue が期待する名前）
  creditOrderNumber: string | null
  creditSupplierId: number | null
  creditSupplierName: string | null
  creditCategoryId: number | null
  creditCategoryName: string | null
  creditIsSbRelated: boolean | null
  creditQualifiedBusinessNumber: string | null
  creditInvoiceAmountPreTax: number | null
  creditInvoiceAmountWithTax: number | null
  creditInterimWipReceivedWithTax?: number | null
  creditInterimWipReceivedPreTax?: number | null
  creditInterimCompletedWorkWithTax?: number | null
  creditInterimCompletedWorkPreTax?: number | null
  creditCashAmountWithTax?: number | null
  creditCashAmountPreTax?: number | null
  creditBillAmountWithTax?: number | null
  creditBillAmountPreTax?: number | null
  creditTaxCategory: CreditTaxCategory | null
  creditTaxRate: TaxRate | null
  creditRecordingDate: string | null
  creditInvoiceDate: string | null
  creditInvoiceNumber: string | null
  creditAcceptanceDate: string | null
  creditExpectedPaymentDate: string | null
  creditInvoiceTypeId?: number | null
  creditBranchCode?: string | null
  creditElectronicBill: PaymentCategory | null
  creditBillIssueDate?: string | null
  creditBillSiteDays?: number | null
  creditBillDueDate?: string | null
  creditBillRatio?: number | null
  creditEmployeeId?: number | null
  creditEmployeeNumber?: number | null
  creditLastName?: string | null
  creditFirstName?: string | null
  creditEmail?: string | null
  creditNote: string | null
  creditUpdatedAt: string | null

  // 表示用のソートID（任意）
  viewNumber?: number
}
