// 引き去り画面で使用する最小限の未払いデータ型
export type WithdrawalUnpaidDebit = {
  id: number
  payeeName: string 
  expectedAmount: number
  actualAmount: number
  categoryId: number
  dueDate: string
  reason: string
  createdAt: string
}

