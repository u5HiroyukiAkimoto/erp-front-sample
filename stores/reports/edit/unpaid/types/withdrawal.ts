// 引き去り画面で使用する最小限の未払いデータ型
export type WithdrawalUnpaidDebit = {
  id: number
  order: { id: number; code: string; name: string }
  payee: { id: number; name: string }
  expectedAmount: number
  actualAmount: number
  categoryId: number
  dueDate: string
  reason: string
  createdAt: string
  updatedAt: string
}

export type WithdrawalUnpaidDebits = WithdrawalUnpaidDebit[]
