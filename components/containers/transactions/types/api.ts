import type {
  TaxRate,
  SubjectName,
} from '@/components/containers/transactions/types'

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
  category_name: SubjectName
  is_sb_related: boolean
  amount_pre_tax: number
  amount_with_tax: number
  tax_category: string
  tax_rate: TaxRate
  qualified_business_number: number
  invoice_issue_date: string
  recording_date: string
  expected_debit_date: string
  debit_category: number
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
