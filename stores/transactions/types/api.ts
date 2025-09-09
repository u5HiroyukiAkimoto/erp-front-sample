import type { InvoiceTypeId } from '@/components/containers/transactions/types'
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

export type CreditTaxCategory = 'TAXABLE_11' | 'NON_TAXABLE_0' // 課税区分 TAXABLE_11は課税、NON_TAXABLE_0は非課税
export type DebitTaxCategory = 'TAXABLE_31' | 'NON_TAXABLE_0' // 課税区分 TAXABLE_31は課税、NON_TAXABLE_0は非課税
export type TaxRate =
  | 'STANDARD_8'
  | 'STANDARD_10'
  | 'REDUCED_8'
  | 'NON_TAXABLE_0' // 税率 STANDARD_8は8%、STANDARD_10は10%、REDUCED_8は軽減税率の8%

export type TransactionQueryParams = {
  'recording-start'?: string // 計上日(開始) YYYY-MM-DD形式 - 例: 2025-04-01
  'recording-end'?: string // 計上日(終了) YYYY-MM-DD形式 - 例: 2025-06-30
  'department-id'?: number // 部門ID - 例: 1
  'project-name'?: string // プロジェクト名 - 例: プロジェクト1
  'site-ids'?: string[] // サイトID(複数指定可) - 例: [1, 2, 3]
  'order-ids'?: string[] // オーダーID(複数指定可) - 例: [1, 2, 3]
  'supplier-id'?: number // 取引先ID - 例: 1
  'order-name'?: string // オーダー名（工事名） - 例: オーダー名
  'category-name'?: string // 科目名 - 例: 科目名
  'created-start'?: string // 作成日(開始) YYYY-MM-DD形式 - 例: 2025-04-01
  'created-end'?: string // 作成日(終了) YYYY-MM-DD形式 - 例: 2025-06-30
  'is-sb-related'?: boolean // SB関連工事か否か - 例: true
  'min-amount'?: number // 最小金額 - 例: 1000000
  'max-amount'?: number // 最大金額 - 例: 10000000
  remarks?: string // 備考 - 例: 備考
  'branch-code'?: string // 枝番 - 例: 001
  'expected-debit-date'?: string // 支払予定日 YYYY-MM-DD形式 - 例: 2025-05-01
}

export type PostMergeTransactionsParams = {
  target_order_id: number // 対象オーダーID
  debit_ids: string[] // 出金IDの配列
}

// ── 出金APIレスポンス ──
export type GetDebitApiResponse = {
  id: string // 出金ID
  department_id: number // 部門 ID オーダーが紐づく部門
  department_code: number // 部門コード オーダーが紐づく部門
  department_name: string // 部門名 オーダーが紐づく部門
  project_id: number // プロジェクト ID
  project_name: string // プロジェクト名
  project_code: string // プロジェクトコード
  order_id: number // オーダーID
  order_name: string // 工事名
  order_code: string // オーダーコード
  is_sb_related: boolean // SB関連工事か否か
  site_id: string // サイト ID
  supplier_id: number // 取引先 ID
  supplier_name: string // 取引先名
  category_id: number // 科目 ID
  category_code: number // 科目コード
  category_name: string // 科目名
  order_number: string // 注文書番号
  debit_date: string // 出金日
  amount_pre_tax: number // 金額(税別)
  amount_with_tax: number // 金額(税込)
  tax_category: DebitTaxCategory // 課税区分 TAXABLE_31:課税 NON_TAXABLE_0:非課税
  tax_rate: TaxRate // 税率 STANDARD_8:8% STANDARD_10:10% REDUCED_8:減税8%
  qualified_business_number: string // 適格事業者番号
  invoice_issue_date: string // 請求書発行日
  invoice_number: string // 請求書番号
  recording_date: string // 計上日
  expected_debit_date: string // 出金予定日
  debit_method?: PaymentCategory // 出金方法 (optional: フロントでは送信しない)
  bill_issue_date: string // 発生日
  bill_site_days: number // サイト日数(手形の場合)
  bill_due_date: string // 手形期日
  bill_ratio: number // でんさい/手形比率
  remarks: string // 備考
  employee_id: number // 作成者 (社員 ID)
  employee_number: number // 社員番号
  last_name: string // 社員名 姓
  first_name: string // 社員名 名
  email: string // メールアドレス
  created_at: string // 作成日時
  updated_at: string // 更新日時
  deleted_at: string | null // 削除日時
}

export type PostDebitApiRequest = {
  order_id: number // オーダーID
  supplier_id: number // 取引先 ID
  category_id: number // 科目 ID
  order_number: string // 注文書番号
  debit_date: string // 出金日 (YYYY-MM-DD)
  amount_pre_tax: number // 金額(税別)
  amount_with_tax: number // 金額(税込)
  tax_category: DebitTaxCategory // 課税区分
  tax_rate: TaxRate | '' // 税率
  qualified_business_number: string | null // 適格事業者番号
  invoice_number: string | null // 請求書番号
  invoice_issue_date: string // 請求書発行日 (YYYY-MM-DD)
  recording_date: string // 計上日 (YYYY-MM-DD)
  expected_debit_date: string // 出金予定日 (YYYY-MM-DD)
  debit_method?: PaymentCategory // 出金方法 (optional: フロントでは送信しない)
  bill_issue_date: string | null // 発生日 (YYYY-MM-DD)
  bill_site_days: number | null // サイト日数(手形の場合)
  bill_due_date: string | null // 手形期日 (YYYY-MM-DD)
  bill_ratio: number | null // でんさい/手形比率
  remarks: string | null // 備考
}

/**
 * 入金情報
 */
// ── 入金APIレスポンス ──
export type GetCreditApiResponse = {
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
  site_id: string // サイト ID
  supplier_id: number // 取引先 ID
  supplier_name: string // 取引先名
  category_id: number // 科目 ID
  category_code: number // 科目コード
  category_name: string // 科目名
  credit_date: string // 入金日 (YYYY-MM-DD)
  order_number: string // 注文書番号
  branch_code: string // 枝番
  amount_pre_tax: number // 金額(税別)
  amount_with_tax: number // 金額(税込)
  interim_wip_received_with_tax: number | null // 中間金内 未成受入相当額（税込）
  interim_wip_received_pre_tax: number | null // 中間金内 未成受入相当額（税別）
  interim_completed_work_with_tax: number | null // 中間金内 完成出来高相当額（税込）
  interim_completed_work_pre_tax: number | null // 中間金内 完成出来高相当額（税別）
  tax_category: CreditTaxCategory // 課税区分 TAXABLE_11:課税 NON_TAXABLE_0:非課税
  tax_rate: TaxRate // 税率
  qualified_business_number: string // 適格事業者番号
  invoice_number: string // 請求書番号
  invoice_date: string // 請求書発行日 (YYYY-MM-DD)
  acceptance_date: string // 検収日 (YYYY-MM-DD)
  recording_date: string // 計上日 (YYYY-MM-DD)
  expected_credit_date: string // 入金予定日 (YYYY-MM-DD)
  invoice_type_id: InvoiceTypeId // 請求書種類
  credit_method: PaymentCategory // 入金方法
  cash_amount_with_tax: number | null // 現金振込額（税込）
  cash_amount_pre_tax: number | null // 現金振込額（税別）
  bill_amount_with_tax: number | null // でんさい/手形 振込額（税込）
  bill_amount_pre_tax: number | null // でんさい/手形 振込額（税別）
  bill_credit_date: string | null // 手形入金日 (YYYY-MM-DD)
  bill_issue_date: string | null // 手形発生日 (YYYY-MM-DD)
  bill_site_days: number | null // サイト日数(手形の場合)
  bill_due_date: string | null // 手形期日 (YYYY-MM-DD)
  bill_ratio: number | null // でんさい/手形比率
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

export type PostCreditApiRequest = {
  order_id: number // オーダーID
  supplier_id: number // 取引先 ID
  branch_code: string // 枝番
  order_number: string // 注文書番号
  credit_date: string // 入金日 (YYYY-MM-DD)
  amount_pre_tax: number // 金額(税別)
  amount_with_tax: number // 金額(税込)
  interim_wip_received_with_tax: number | null // 中間金内 未成受入相当額（税込）
  interim_wip_received_pre_tax: number | null // 中間金内 未成受入相当額（税別）
  interim_completed_work_with_tax: number | null // 中間金内 完成出来高相当額（税込）
  interim_completed_work_pre_tax: number | null // 中間金内 完成出来高相当額（税別）
  tax_category: CreditTaxCategory // 課税区分
  tax_rate: TaxRate | '' // 税率
  qualified_business_number: string | null // 適格事業者番号
  invoice_number: string | null // 請求書番号
  invoice_date: string | null // 請求書発行日 (YYYY-MM-DD)
  acceptance_date: string | null // 検収日 (YYYY-MM-DD)
  recording_date: string | null // 計上日 (YYYY-MM-DD)
  expected_credit_date: string | null // 入金予定日 (YYYY-MM-DD)
  invoice_type_id: InvoiceTypeId // 請求書種類
  credit_method: PaymentCategory // 入金方法
  cash_amount_with_tax: number | null // 現金振込額（税込）
  cash_amount_pre_tax: number | null // 現金振込額（税別）
  bill_amount_with_tax: number | null // でんさい/手形 振込額（税込）
  bill_amount_pre_tax: number | null // でんさい/手形 振込額（税別）
  bill_issue_date: string | null // 手形発生日 (YYYY-MM-DD)
  bill_credit_date: string | null // 手形入金日 (YYYY-MM-DD)
  bill_site_days: number | null // サイト日数(手形の場合)
  bill_due_date: string | null // 手形期日 (YYYY-MM-DD)
  bill_ratio: number | null // でんさい/手形比率
  remarks: string | null // 備考
}

export type TransactionApiRequest = {
  type: Tabs
  'created-start'?: string // YYYY-MM-DD 作成日(開始)
  'created-end'?: string // YYYY-MM-DD 作成日(終了)
  'recording-start'?: string // YYYY-MM-DD 計上日(開始)
  'recording-end'?: string // YYYY-MM-DD 計上日(終了)
  'department-id'?: number // 部門ID
  'project-name'?: string // プロジェクト名
  'site-ids'?: string // サイトコード
  'order-ids'?: string // オーダーID
  'supplier-id'?: number // 取引先ID
  'order-name'?: string // オーダー名（工事名）
  'category-name'?: string // 科目名
  'is-sb-related'?: boolean // SB関連工事か否か
  'min-amount'?: number // 最小金額
  'max-amount'?: number // 最大金額
  remarks?: string // 備考
  'branch-code'?: string // 枝番
  'expected-debit-date'?: string // YYYY-MM-DD 支払予定日
  'debit-method'?: PaymentCategory // 出金方法
}
