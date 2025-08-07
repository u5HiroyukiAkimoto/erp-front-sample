// 未払処理フォーム関連の型定義

// 基本の未払い項目の型定義（新規追加用のベース）
export type UnpaidItem = {
  payeeId: number | null // 取引先ID
  expectedAmount: number // 予定金額
  categoryId: number // 区分ID
  dueDate: string // 支払期日(YYYY-MM)
  reason: string // 理由
  isEditable?: boolean // 編集可能かどうか（デフォルト: true）
}

// 永続化された未払い項目の型定義（表示のみ）
export type PersistedUnpaidItem = UnpaidItem & {
  id: number // 一意のID
  payeeName: string // 取引先名
  actualAmount: number // 実清算計上金額（永続化データにのみ存在）
  isEditable: false
  orderId: number // 注文ID
  orderCode: string // 注文コード
  orderName: string // 注文名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

// 新規未払い項目の型定義（編集可能）
export type NewUnpaidItem = UnpaidItem & {
  isEditable: true
}

// 未払処理フォームデータの型定義
export type UnpaidFormData = {
  persistedItems: PersistedUnpaidItem[] // 永続化されたアイテム（表示のみ）
  newItems: NewUnpaidItem[] // 新規アイテム（編集可能）
}

// 未払処理フォームプロパティの型定義
export type UnpaidFormProps = {
  currentMaterialCumulative: number
  currentOutsourcingCumulative: number
}

// 区分のオプション
export const UNPAID_CATEGORY_OPTIONS = [
  { label: '材料費', value: 1 },
  { label: '外注費', value: 2 },
] as const
