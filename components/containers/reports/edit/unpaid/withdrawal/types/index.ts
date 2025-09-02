export type PersistedUnpaidWithdrawalItem = {
  id: number
  payeeName: string
  expectedAmount: number
  actualAmount: number
  categoryId: number
  dueDate: string
  reason: string
  isEditable: boolean
  createdAt: string
}
