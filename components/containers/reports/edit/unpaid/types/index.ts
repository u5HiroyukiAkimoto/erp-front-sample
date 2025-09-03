import type { CreateUnpaidForm } from '@/stores/reports/edit/unpaid/types'

// Store側の型定義を再エクスポート
export type {
  UnpaidDebit,
  UnpaidDebits,
  CreateUnpaidForm,
  Order,
  Payee,
} from '@/stores/reports/edit/unpaid/types'

// UI用の表示形式（永続化されたデータ） - UnpaidDebitを平坦化した構造
export type PersistedUnpaidItem = {
  id: number
  payeeId: number
  payeeName: string
  expectedAmount: number
  actualAmount: number
  categoryId: number
  dueDate: string
  reason: string
  isEditable: boolean
  orderId: number
  orderCode: string
  orderName: string
  createdAt: string
  updatedAt: string
}

export type DisplayUnpaidItem = {
  id: number
  payeeName: string
  expectedAmount: number
  actualAmount: number
  categoryId: number
  dueDate: string
  reason: string
}

// 新規追加用の編集可能項目
export type NewUnpaidItem = CreateUnpaidForm & {
  isEditable: true
}

// 基本項目（後方互換性のため）
export type UnpaidItem = Omit<CreateUnpaidForm, 'isEditable'> & {
  isEditable?: boolean
}
