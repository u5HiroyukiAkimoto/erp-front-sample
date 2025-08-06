import type {
  CreditTaxCategory,
  DebitTaxCategory,
  TaxRate,
} from '@/stores/transactions/types/api'

export type BaseAutoCompleteOption = {
  value: number
  title: string
}
export type OrderOption = BaseAutoCompleteOption
export type SupplierOption = BaseAutoCompleteOption

export type CategoryName = '外注' | '材料'
export type InvoiceType = 'INITIAL' | 'INTERIM' | 'FINAL' // INITIAL: 着手金, INTERIM: 中間金, FINAL: 完成
// 入金
export type TransactionCreditFormData = {
  // 注文情報
  orderNumber: string // 注文番号
  orderId: number | string // 注文ID
  orderCode: string // MTIの物件ID
  branchCode: string // 枝番
  // 顧客情報
  supplierId: number | string // 顧客ID
  supplierName: string // 顧客名
  constructionName: string // 工事名
  // 金額情報
  taxCategory: CreditTaxCategory | null // 税区分
  taxRate: TaxRate | null // 税率
  amountPreTax: number | null // 請求金額（税別）
  amountWithTax: number | null // 請求金額（税込）
  // 中間金関連の金額情報
  interimWipReceivedWithTax: number | null // 中間金内 未成受入相当額（税込）
  interimWipReceivedPreTax: number | null // 中間金内 未成受入相当額（税別）
  interimCompletedWorkWithTax: number | null // 中間金内 完成出来高相当額（税込）
  interimCompletedWorkPreTax: number | null // 中間金内 完成出来高相当額（税別）
  // 請求情報
  creditDate: string // 入金日
  qualifiedBusinessNumber: string // 適格事業者番号
  invoiceNumber: string // 請求書番号
  invoiceDate: string // 請求日
  recordingDate: string // 計上日
  // 分類情報
  invoiceType: InvoiceType // 請求種別
  categoryId: number // 科目ID
  paymentMethod: number[] // 複数選択可能
  // 現金・でんさい/手形の金額情報
  cashAmountWithTax: number | null // 現金振込額（税込）
  cashAmountPreTax: number | null // 現金振込額（税別）
  billAmountWithTax: number | null // でんさい/手形 振込額（税込）
  billAmountPreTax: number | null // でんさい/手形 振込額（税別）
  // 入金確認日
  cashCreditConfirmationDate: string // 現金入金確認日
  billCreditConfirmationDate: string // でんさい/手形入金確認日
  expectedCreditDate: string // 現金入金予定日
  billIssueDate: string // 発生日
  siteData: number | null // サイト
  billDueDate: string // 支払期日
  billRatio: number // でんさい/手形比率
  acceptanceDate: string // 検収日
  // その他
  remarks: string
}

// 出金
export type TransactionDebitFormData = {
  // 注文情報
  orderNumber: string // 注文番号
  orderId: number | string // 注文ID
  orderCode: string // MTIの物件ID
  categoryId: number // 科目ID
  constructionName: string // 工事名
  // 支払い先情報
  supplierId: number | string // 支払い先ID
  supplierName: string // 支払い先名
  // 金額情報
  taxCategory: DebitTaxCategory | null // 課税区分
  taxRate: TaxRate | null // 税率
  amountPreTax: number | null // 支払金額（税別）
  amountWithTax: number | null // 支払金額（税込）
  // 請求情報(請求書発行日、計上日、支払予定日)
  invoiceIssueDate: string // 請求書発行日
  invoiceNumber: string // 請求書番号
  recordingDate: string // 計上日
  // 分類情報
  qualifiedBusinessNumber: string // 適格事業者番号
  paymentMethod: number[] // 複数選択可能
  expectedDebitDate: string // 支払予定日
  billIssueDate: string // 発生日
  debitDate: string // 出金日
  siteData: number | null // サイト
  billDueDate: string // 支払期日
  billRatio: number // でんさい/手形比率
  // 備考
  remarks: string
}
