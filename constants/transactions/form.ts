export const TAX_RATE_OPTIONS = [
  { label: '10%', value: 'STANDARD_10', active: true },
  { label: '軽減8%', value: 'REDUCED_8', active: true },
  { label: '8%', value: 'STANDARD_8', active: true },
  { label: '非課税', value: 'NON_TAXABLE_0', active: true },
] as const

export const INVOICE_TYPE_OPTIONS = [
  { label: '着手金', value: 'INITIAL' },
  { label: '中間金', value: 'INTERIM' },
  { label: '完了', value: 'FINAL' },
] as const

export const CREDIT_CATEGORY_OPTIONS = [
  { label: '-', value: 0 },
  { label: '未成工事受入金', value: 1 },
  { label: '完成工事高', value: 2 },
] as const

// 請求種別に対応する科目のマッピング
export const INVOICE_TYPE_TO_CATEGORY = {
  INITIAL: 1, // 着手金 → 未成工事受入金
  INTERIM: 0, // 中間金 → ハイフン
  FINAL: 2, // 完了 → 完成工事高
} as const

export const DEBIT_CATEGORY_OPTIONS = [
  { label: '外注', value: 1 },
  { label: '材料', value: 2 },
  { label: '立替', value: 3 },
] as const

export const PAYMENT_METHOD_OPTIONS = [
  { label: '現金振込', value: 1, active: true },
  { label: 'でんさい', value: 2, active: true },
  { label: '手形', value: 3, active: true },
] as const

export const SB_RELATED_WORK_OPTIONS = [
  { label: 'SB関連工事', value: true },
  { label: 'SB関連工事ではない', value: false },
] as const

export const CASH_NUM = 1
export const ERMC_NUM = 2
export const NOTE_PAYMENT_NUM = 3

export const SITE_OPTIONS = [
  { label: '30日', value: 30 },
  { label: '60日', value: 60 },
  { label: '90日', value: 90 },
  { label: '120日', value: 120 },
] as const
