import { useUnpaidWithdrawalStore } from '@/stores/reports/edit/unpaid/withdrawal'

export type UnpaidWithdrawalValidationResult =
  | {
      ok: true
    }
  | {
      ok: false
      message: string
      invalidIds?: number[]
    }

/**
 * 未払い引き去り送信前の入力バリデーション
 * - ユーザーが操作したレコードのみを対象
 * - 実清算計上金額: 数値かつ0以上
 * - 理由: 非空
 */
export const useUnpaidWithdrawalValidation = () => {
  const store = useUnpaidWithdrawalStore()

  const validateUnpaidWithdrawalSubmit =
    (): UnpaidWithdrawalValidationResult => {
      const modified = store.getModifiedUnpaidDebits()

      if (modified.length === 0) {
        return { ok: false, message: '変更されたデータがありません。' }
      }

      const invalids = modified.filter((u) => {
        const amountValid =
          typeof u.actualAmount === 'number' &&
          Number.isFinite(u.actualAmount) &&
          u.actualAmount >= 0
        const reasonValid = !!u.reason && u.reason.trim().length > 0
        return !(amountValid && reasonValid)
      })

      if (invalids.length > 0) {
        return {
          ok: false,
          message: '実清算計上金額と理由は必須です。入力を確認してください。',
          invalidIds: invalids.map((u) => u.id),
        }
      }

      return { ok: true }
    }

  return { validateUnpaidWithdrawalSubmit }
}
