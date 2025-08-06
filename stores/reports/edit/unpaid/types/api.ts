/**
 * 未払いAPI関連の型定義
 */

// 共通レスポンス型
export type CommonSuccessResponse = Record<string, unknown>

export type ErrorResponse = {
  code: string
  message: string
}

// オーダー情報型
export type OrderInfo = {
  id: number
  code: string
  name: string
}

// 取引先情報型
export type PayeeInfo = {
  id: number
  name: string
  code: string
}

// 未払いデータ型（APIレスポンス）
export type UnpaidDebitApi = {
  id: number
  order: OrderInfo
  payee: PayeeInfo
  expected_amount: number
  actual_amount: number
  profit: number
  category_id: number
  due_date: string
  reason: string
  employee_id: number
  last_name: string
  first_name: string
  created_at: string
  updated_at: string
}

// 未払い一覧のレスポンス型
export type UnpaidDebitsApi = UnpaidDebitApi[]

// 未払い作成リクエスト型
export type CreateUnpaidDebitRequest = {
  order_id: number
  payee_id: number
  expected_amount?: number
  category_id?: number
  due_date?: string
  reason?: string
}

// 未払い更新リクエスト型
export type UpdateUnpaidDebitRequest = {
  id: number
  order_id: number
  payee_id: number
  expected_amount?: number
  category_id?: number
  due_date?: string
  reason?: string
}

// 削除リクエスト型
export type DeleteUnpaidDebitRequest = Record<string, unknown>

// 引き去りリクエスト型
export type PayUnpaidDebitRequest = {
  actual_amount: number
}
