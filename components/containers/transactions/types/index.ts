export type CategoryName = '未成工事受入金' | '完成工事高'
export type TaxRate = '10%' | '8%' | '非課税'
export type InvoiceType = '着手金' | '中間金' | '完成'

// 入金
export type TransactionCreditFormData = {
  // 注文情報
  orderNumber: string // 注文番号
  orderId: string // 注文ID
  // 顧客情報
  customerName: string // 顧客名
  constructionName: string // 工事名
  // 金額情報
  amountExTax: string // 請求金額（税別）
  taxRate: TaxRate // 税率
  amountIncTax: string // 請求金額（税込）
  // 請求情報
  qualifiedBusinessNumber: string // 適格事業者番号
  invoiceNumber: string // 請求書番号
  invoiceDate: string // 請求日
  recordingDate: string // 計上日
  // 分類情報
  invoiceType: InvoiceType // 請求種別
  categoryId: number // 科目ID
  paymentMethod: number[] // 複数選択可能
  expectedCreditDate: string // 入金予定日
  occurrenceDate: string // 発生日
  siteData: number // サイト
  paymentDueDate: string // 支払期日
  paymentRatio: number // 比率
  inspectionDate: string // 検収日
  // その他
  remarks: string
}

// 出金
export type TransactionDebitFormData = {
  // 注文情報
  orderNumber: string // 注文番号
  orderId: string // 注文ID
  categoryId: number // 科目ID
  constructionName: string // 工事名
  // 支払い先情報
  payeeName: string // 支払い先名
  // 金額情報
  amountExTax: string // 支払金額（税別）
  amountIncTax: string // 支払金額（税込）
  taxRate: TaxRate // 税率
  // 請求情報(請求書発行日、計上日、支払予定日)
  paymentMethod: number[] // 複数選択可能
  expectedDebitDate: string // 支払予定日
  occurrenceDate: string // 発生日
  siteData: number // サイト
  paymentDueDate: string // 支払期日
  paymentRatio: number // 比率
  // 備考
  remarks: string
}
