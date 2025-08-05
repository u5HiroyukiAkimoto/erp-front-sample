// 未払処理フォーム関連の型定義

// 未払い項目の型定義
export type UnpaidItem = {
  id: string // 一意のID（フロントエンド用）
  supplier: string // 発注先
  amount: number // 金額（税抜）
  category: 'material' | 'outsourcing' // 区分（材料費/外注費）
  expectedPaymentMonth: string // 入金予定月（YYYY-MM形式）
  reason: string // 理由
}

// 未払処理フォームデータの型定義
export type UnpaidFormData = {
  items: UnpaidItem[]
}

// 未払処理フォームプロパティの型定義
export type UnpaidFormProps = {
  currentMaterialCumulative: number
  currentOutsourcingCumulative: number
}

// 区分のオプション
export const UNPAID_CATEGORY_OPTIONS = [
  { label: '材料費', value: 'material' },
  { label: '外注費', value: 'outsourcing' },
] as const
