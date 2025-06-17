import type {
  CategoryName,
  InvoiceType,
} from '@/components/containers/transactions/types'

/**
 * 入金方法のカテゴリ
 * CASH: 現金のみ
 * BILL: 手形のみ
 * ELECTRONIC_BILL: でんさいのみ
 * CASH_AND_BILL: 現金と手形
 * CASH_AND_ELECTRONIC_BILL: 現金とでんさい
 */
export type PaymentCategory =
  | 'CASH'
  | 'BILL'
  | 'ELECTRONIC_BILL'
  | 'CASH_AND_BILL'
  | 'CASH_AND_ELECTRONIC_BILL'

// ── 失敗時のレスポンス ──
export type ApiErrorResponse = {
  /** エラーコード (例: "5001") */
  meta: string
  /** エラーメッセージ (例: "事業所IDが必須です。") */
  message: string
}

// ── 成功時のレスポンス ──
// T が何であれ、meta/message は絶対に含まれないと明示
export type ApiSuccessResponse<T> = T & {
  meta?: undefined
  message?: undefined
}

// ── 汎用レスポンス ──
export type ApiResponse<T> = ApiErrorResponse | ApiSuccessResponse<T>

// ── 出金APIレスポンス ──
export type DebitApiResponse = {
  id: number
  department_id: number
  department_code: string
  department_name: string
  project_id: number
  project_name: string
  project_code: string
  order_number: string
  site_id: number
  site_code: string
  order_id: number
  supplier_id: number
  supplier_name: string
  order_name: string
  category_id: number
  category_code: number
  category_name: CategoryName
  is_sb_related: boolean
  amount_pre_tax: number
  amount_with_tax: number
  tax_category: string
  tax_rate: 8 | 10
  qualified_business_number: number
  invoice_issue_date: string
  recording_date: string
  expected_debit_date: string
  debit_category: PaymentCategory
  site_days: number
  debit_due_date: string
  electronic_bill_ratio: number
  remarks: string
  employee_id: number
  employee_number: number
  last_name: string
  first_name: string
  email: string
  created_at: string
  updated_at: string
  deleted_at: string | null
}

// ── 入金APIレスポンス ──
export type CreditApiResponse = {
  id: number
  department_id: number
  department_code: string
  department_name: string
  project_id: number
  project_name: string
  project_code: string
  order_number: string
  order_name: string // 工事名
  site_id: number
  site_code: string
  supplier_id: number // 取引先ID
  supplier_name: string // 取引先名
  category_id: number
  category_code: number
  category_name: CategoryName
  is_sb_related: boolean
  amount_pre_tax: number
  amount_with_tax: number
  tax_category: string
  tax_rate: 8 | 10
  qualified_business_number: number
  invoice_number: string // 請求書番号
  invoice_date: string
  acceptance_date: string // inspectionDate に対応
  recording_date: string // recordingDate に対応
  expected_credit_date: string
  invoice_type: InvoiceType
  credit_category: PaymentCategory // 入金方法のカテゴリ
  site_days: number // siteData に対応
  credit_due_date: string // FIXME: 用途不明なため、一旦そのまま定義
  electronic_bill_ratio: number // 比率
  remarks: string
  employee_id: number
  employee_number: number
  last_name: string
  first_name: string
  email: string
  created_at: string
  updated_at: string
  deleted_at: string | null
}
