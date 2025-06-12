export type PaymentMethod = 'でんさい' | '現金振込' | '手形'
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
  expectedCreditDate: string // 入金予定日
  // 分類情報
  invoiceType: InvoiceType // 請求種別
  categoryName: CategoryName // 請求科目
  paymentMethod: string[] // 複数選択可能
  paymentRatio: number // 支払比率（オプション）
  inspectionDate: string // 研修日（オプション）
  siteData: number // 支払サイト（オプション）
  // その他
  remarks: string
}

// 出金
export type TransactionDebitFormData = {
  // 注文情報
  orderNumber: string // 注文番号
  orderId: string // 注文ID
  categoryName: CategoryName // 科目
  constructionName: string // 工事名
  // 支払い先情報
  payeeName: string // 支払い先名
  // 金額情報
  amountExTax: string // 支払金額（税別）
  amountIncTax: string // 支払金額（税込）
  taxRate: TaxRate // 税率
  // 請求情報(請求書発行日、計上日、支払予定日)
  paymentMethod: PaymentMethod[] // 支払方法（複数選択可能）
  siteData: number // 支払サイト（でんさい選択時入力必須）
  expectedCreditDate: string // 支払期日（手形選択時入力必須）
  paymentRatio: number // 支払比率（でんさいや手形での受け入れがある場合入職必須）
  // 備考
  remarks: string
}
