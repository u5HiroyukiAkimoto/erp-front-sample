export type TransactionDepositFormData = {
  // 部門情報
  departmentCode: string
  departmentName: string
  // プロジェクト情報
  projectCode: string
  projectName: string
  // 注文情報
  orderNumber: string
  siteId: string
  orderId: string
  // 顧客情報
  customerCode: string
  customerName: string
  workName: string
  // 金額情報
  amountExTax: string // 請求金額（税別）
  taxRate: '10%' | '8%' | '非課税'
  amountIncTax: string // 請求金額（税込）
  // 請求情報
  communicationNumber: string // 適格事業者番号
  invoiceNumber: string // 請求書番号
  invoiceDate: string // 請求日
  accountingDate: string // 計上日
  paymentDueDate: string // 入金予定日
  // 分類情報
  invoiceType: '着手金' | '中間金' | '完成'
  subjectName: '未成工事受入金' | '完成工事高'
  paymentMethod: string[] // 複数選択可能
  paymentRatio: number // 支払比率（オプション）
  paymentDate: string // 支払日（オプション）
  siteData: number // 支払サイト（オプション）
  SBRelatedWork: boolean // SB関連工事かどうか
  // その他
  remarks: string
}
