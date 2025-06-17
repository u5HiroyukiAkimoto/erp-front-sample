import type {
  CategoryName,
  InvoiceType,
} from '@/components/containers/transactions/types'
import type { Tabs } from '@/components/containers/transactions/types/search'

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
  | 'ELECTRONIC_BILL'
  | 'BILL'
  | 'CASH_AND_BILL'
  | 'CASH_AND_ELECTRONIC_BILL' // 入金方法

export type TaxCategory = 'TAXABLE_11' | 'NON_TAXABLE_0' // 課税区分 TAXABLE_11は課税、NON_TAXABLE_0は非課税
export type TaxRate =
  | 'STANDARD_8'
  | 'STANDARD_10'
  | 'REDUCED_8'
  | 'NON_TAXABLE_0' // 税率 STANDARD_8は8%、STANDARD_10は10%、REDUCED_8は軽減税率の8%

// ── 出金APIレスポンス ──
export type DebitApiResponse = {
  id: number
  department_id: number
  department_code: number
  department_name: string
  project_id: number
  project_name: string
  project_code: string
  site_id: number
  site_code: string // Added
  order_id: number
  order_code: string // Added
  order_name: string
  is_sb_related: boolean
  supplier_id: number
  supplier_name: string
  category_id: number
  category_code: number
  category_name: CategoryName
  order_number: string
  amount_pre_tax: number
  amount_with_tax: number
  tax_category: TaxCategory
  tax_rate: TaxRate
  qualified_business_number: number
  invoice_issue_date: string
  recording_date: string
  expected_debit_date: string
  debit_method: PaymentCategory
  bill_issue_date: string
  bill_site_days: number
  bill_due_date: string
  bill_ratio: number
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

/**
 * 入金情報
 */
// ── 入金APIレスポンス ──
export type CreditApiResponse = {
  id: string // 入金ID
  department_id: number // 部門 ID オーダーが紐づく部門
  department_code: string // 部門コード オーダーが紐づく部門
  department_name: string // 部門名 オーダーが紐づく部門
  project_id: number // プロジェクト ID
  project_name: string // プロジェクト名
  project_code: string // プロジェクトコード
  order_id: number // オーダーID
  order_code: string // オーダーコード
  order_name: string // 工事名
  is_sb_related: boolean // SB関連工事か否か
  site_id: number // サイト ID
  site_code: string // サイトコード
  supplier_id: number // 取引先 ID
  supplier_name: string // 取引先名
  category_id: number // 科目 ID
  category_code: number // 科目コード
  category_name: string // 科目名
  order_number: string // 注文書番号
  branch_code: string // 枝番
  amount_pre_tax: number // 金額(税別)
  amount_with_tax: number // 金額(税込)
  tax_category: TaxCategory // 課税区分
  tax_rate: TaxRate // 税率
  qualified_business_number: number // 適格事業者番号
  invoice_number: string // 請求書番号
  invoice_date: string // 請求書発行日 (YYYY-MM-DD)
  acceptance_date: string // 検収日 (YYYY-MM-DD)
  recording_date: string // 計上日 (YYYY-MM-DD)
  expected_credit_date: string // 入金予定日 (YYYY-MM-DD)
  invoice_type: InvoiceType // 請求書種類
  credit_method: PaymentCategory // 入金方法
  bill_issue_date: string | null // 手形発生日 (YYYY-MM-DD)
  bill_site_days: number | null // サイト日数(手形の場合)
  bill_due_date: string | null // 手形期日 (YYYY-MM-DD)
  bill_ratio: number | null // 手形比率
  remarks: string | null // 備考
  employee_id: number // 作成者 (社員 ID)
  employee_number: number // 社員番号
  last_name: string // 社員名 姓
  first_name: string // 社員名 名
  email: string // メールアドレス
  created_at: string // 作成日時 (ISO 8601)
  updated_at: string // 更新日時 (ISO 8601)
  deleted_at: string | null // 削除日時 (ISO 8601)
}

export type TransactionApiRequest = {
  type: Tabs
  'branch-name'?: string
  department?: string
  'project-name'?: string
  'site-id'?: string
  'order-id'?: string
  'order-name'?: string
  'work-name'?: string
  'customer-name'?: string
  'due-date'?: string // YYYY-MM-DD
  'start-date'?: string // YYYY-MM-DD
  'end-date'?: string // YYYY-MM-DD
  'category-name'?: CategoryName | string
  'is-sb-related'?: boolean | null
  'debits-date'?: string // YYYY-MM-DD
  'amount-min'?: number | null
  'amount-max'?: number | null
  'invoice-type'?: InvoiceType | string
  remarks?: string
}
