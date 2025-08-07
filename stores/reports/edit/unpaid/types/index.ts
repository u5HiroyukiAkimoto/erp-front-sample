/**
 * 未払い管理のフロントエンド用型定義
 */

// オーダー情報（フロントエンド用）
export type Order = {
  id: number
  code: string
  name: string
}

// 取引先情報（フロントエンド用）
export type Payee = {
  id: number
  name: string
  code: string
}

// 未払いデータ（フロントエンド用）
export type UnpaidDebit = {
  id: number
  order: Order
  payee: Payee
  expectedAmount: number
  actualAmount: number
  profit: number
  categoryId: number
  dueDate: string
  reason: string
  employeeId: number
  lastName: string
  firstName: string
  createdAt: string
  updatedAt: string
}

// 未払い一覧
export type UnpaidDebits = UnpaidDebit[]

// 未払い作成フォームデータ
export type CreateUnpaidForm = {
  orderId: number
  payeeId: number
  expectedAmount?: number
  categoryId?: number
  dueDate?: string
  reason?: string
}

// 未払い更新フォームデータ
export type UpdateUnpaidForm = {
  id: number
  orderId: number
  payeeId: number
  expectedAmount?: number
  categoryId?: number
  dueDate?: string
  reason?: string
}

// 引き去りフォームデータ
export type PayUnpaidForm = {
  actualAmount: number
}

// 一覧画面用フィルター
export type UnpaidFilter = {
  orderCode?: string
  payeeName?: string
  dueDateFrom?: string
  dueDateTo?: string
  categoryId?: number
}

// ソート条件
export type UnpaidSort = {
  field: 'dueDate' | 'expectedAmount' | 'createdAt' | 'updatedAt'
  order: 'asc' | 'desc'
}
