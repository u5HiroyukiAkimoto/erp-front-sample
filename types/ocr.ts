/**
 * OCR関連の型定義
 */

// リチェルカOCR 入金データのCSV行
export interface OcrCreditCsvRow {
  注文書番号: string
  工事名: string
  'オーダーID/物件ID': string
  枝番号: string
  取引先コード: string
  '顧客名(取引先名)': string
  適格事業者番号: string
  '請求種別(着手金/中間金/完了)': string
  '税率(10％/軽減8％/非課税)': string
  課税区分: string
  '請求金額(税込)': string
  '請求金額(税別)': string
  '中間金内完成出来高相当額（税別）': string
  '中間金内完成出来高相当額（税込）': string
  '中間金内未成受入相当額（税別）': string
  '中間金内未成受入相当額（税込）': string
  科目コード: string
  科目名: string
  入金方法: string
  'でんさい/手形比率': string
  '現金振込額(税込)': string
  '現金振込額(税別)': string
  'でんさい/手形振込額(税込)': string
  'でんさい/手形振込額(税別)': string
  現金入金予定日: string
  現金入金確認日: string
  'でんさい/手形 発生日': string
  'でんさい/手形 サイト日数': string
  'でんさい/手形 支払期日': string
  'でんさい/手形 入金確認日': string
  請求書発行日: string
  請求書番号: string
  計上日: string
  検収日: string
  備考: string
}

// リチェルカOCR 出金データのCSV行
export interface OcrDebitCsvRow {
  注文書番号: string
  工事名: string
  'オーダーID/物件ID': string
  取引先コード: string
  科目コード: string
  科目名: string
  税率: string
  適格事業者番号: string
  '支払金額(税込)': string
  '支払金額(税別)': string
  請求書番号: string
  計上日: string
  課税区分: string
  現金支払予定日: string
  備考: string
}

// API送信用の入金データ
export interface OcrCreditPayload {
  order_number: string
  order_id: string
  branch_number: string | null
  supplier_code: string
  invoice_type: string
  tax_rate: string
  invoice_amount_with_tax: number | null
  invoice_amount_pre_tax: number | null
  interim_wip_received_with_tax: number | null
  interim_wip_received_pre_tax: number | null
  interim_completed_work_with_tax: number | null
  interim_completed_work_pre_tax: number | null
  account_name: string | null
  payment_method: string
  electronic_bill_ratio: number | null
  cash_transfer_amount_with_tax: number | null
  cash_transfer_amount_pre_tax: number | null
  electronic_bill_amount_with_tax: number | null
  electronic_bill_amount_pre_tax: number | null
  cash_payment_scheduled_date: string | null
  cash_payment_confirmed_date: string | null
  electronic_bill_issue_date: string | null
  electronic_bill_site_days: number | null
  electronic_bill_due_date: string | null
  electronic_bill_payment_confirmed_date: string | null
  invoice_issue_date: string | null
  invoice_number: string | null
  recording_date: string | null
  acceptance_date: string | null
  remarks: string | null
}

// API送信用の出金データ
export interface OcrDebitPayload {
  order_number: string
  order_id: string
  supplier_code: string
  account_name: string
  tax_rate: string
  invoice_amount_with_tax: number | null
  invoice_amount_pre_tax: number | null
  invoice_number: string | null
  recording_date: string | null
  cash_payment_scheduled_date: string | null
  remarks: string | null
}

// API変換結果（入金）
export interface OcrCreditConversionRecord {
  order_code: string
  order_number: string
  branch_code: string | null
  recording_date: string | null
  acceptance_date: string | null
  remarks: string | null
  supplier_code: string
  category: string | null
  tax_category: string | null
  tax_rate: string | null
  qualified_business_number: string | null
  amount_pre_tax: number | null
  amount_with_tax: number | null
  interim_wip_received_with_tax: number | null
  interim_wip_received_pre_tax: number | null
  interim_completed_work_with_tax: number | null
  interim_completed_work_pre_tax: number | null
  credit_method: string | null
  credit_date: string | null
  expected_credit_date: string | null
  cash_amount_pre_tax: number | null
  cash_amount_with_tax: number | null
  bill_site_days: number | null
  bill_ratio: number | null
  bill_issue_date: string | null
  bill_due_date: string | null
  bill_credit_date: string | null
  bill_amount_pre_tax: number | null
  bill_amount_with_tax: number | null
  invoice_type: string | null
  invoice_number: string | null
  invoice_date: string | null
}

// API変換結果（出金）
export interface OcrDebitConversionRecord {
  order_code: string
  order_number: string
  supplier_code: string
  category: string | null
  amount_pre_tax: number | null
  amount_with_tax: number | null
  tax_category: string | null
  tax_rate: string | null
  qualified_business_number: string | null
  invoice_number: string | null
  invoice_issue_date: string | null
  recording_date: string | null
  expected_debit_date: string | null
  remarks: string | null
}

export interface OcrConversionErrorResponse {
  code: string
  message: string
}

export type OcrConversionSuccessResponse<T> = T[]

export type OcrConversionResponse<T> =
  | OcrConversionSuccessResponse<T>
  | OcrConversionErrorResponse

export type OcrCreditConversionResponse =
  OcrConversionResponse<OcrCreditConversionRecord>
export type OcrDebitConversionResponse =
  OcrConversionResponse<OcrDebitConversionRecord>
