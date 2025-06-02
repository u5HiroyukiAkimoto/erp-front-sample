// 各種オプションデータ
export const DEPARTMENT_OPTIONS = [
  '営業部',
  '技術部',
  '管理部',
  '総務部',
] as const

export const TAX_RATE_OPTIONS = [
  { label: '10%', value: '10%' },
  { label: '8%', value: '8%' },
  { label: '非課税', value: '非課税' },
] as const

export const INVOICE_TYPE_OPTIONS = [
  { label: '着手金', value: '着手金' },
  { label: '中間金', value: '中間金' },
  { label: '完成', value: '完成' },
] as const

export const SUBJECT_OPTIONS = [
  { label: '未成工事受入金', value: '未成工事受入金' },
  { label: '完成工事高', value: '完成工事高' },
] as const

export const PAYMENT_METHOD_OPTIONS = [
  { label: '現金振込', value: '現金振込' },
  { label: 'でんさい', value: 'でんさい' },
  { label: '手形', value: '手形' },
] as const

export const SB_RELATED_WORK_OPTIONS = [
  { label: 'SB関連工事', value: true },
  { label: 'SB関連工事ではない', value: false },
] as const
