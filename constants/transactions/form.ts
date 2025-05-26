// 各種オプションデータ
export const DEPARTMENT_OPTIONS = [
  '営業部',
  '技術部',
  '管理部',
  '総務部',
] as const

export const TAX_RATE_OPTIONS = [
  { text: '10%', value: '10%' },
  { text: '8%', value: '8%' },
  { text: '非課税', value: '非課税' },
] as const

export const INVOICE_TYPE_OPTIONS = ['着手金', '中間金', '完成'] as const

export const SUBJECT_OPTIONS = [
  { text: '未成工事受入金', value: '未成工事受入金' },
  { text: '完成工事高', value: '完成工事高' },
] as const

export const PAYMENT_METHOD_OPTIONS = [
  { text: '現金振込', value: '現金振込' },
  { text: 'でんさい', value: 'でんさい' },
  { text: '手形', value: '手形' },
  { text: 'サイト', value: 'サイト' },
] as const
