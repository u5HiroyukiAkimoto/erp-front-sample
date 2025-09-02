import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useUnpaidWithdrawalValidation } from '@/composables/reports/use-unpaid-withdrawal-validation'

// 動的に差し替える変更済みデータ
let mockModified: Array<{ id: number; actualAmount: unknown; reason: string }> =
  []

// ストアのモック: composable が参照する getModifiedUnpaidDebits を差し替え
vi.mock('@/stores/reports/edit/unpaid/withdrawal', () => ({
  useUnpaidWithdrawalStore: () => ({
    getModifiedUnpaidDebits: () => mockModified,
  }),
}))

describe('useUnpaidWithdrawalValidation', () => {
  beforeEach(() => {
    mockModified = []
  })

  it('変更がない場合はNGとメッセージを返す', () => {
    const { validateUnpaidWithdrawalSubmit } = useUnpaidWithdrawalValidation()
    const res = validateUnpaidWithdrawalSubmit()
    expect(res.ok).toBe(false)
    if (!res.ok) expect(res.message).toBe('変更されたデータがありません。')
  })

  it('実清算計上金額が負の値の場合はNG', () => {
    mockModified = [{ id: 1, actualAmount: -1, reason: 'OK' }]
    const { validateUnpaidWithdrawalSubmit } = useUnpaidWithdrawalValidation()
    const res = validateUnpaidWithdrawalSubmit()
    expect(res.ok).toBe(false)
    if (!res.ok) {
      expect(res.message).toBe(
        '実清算計上金額と理由は必須です。入力を確認してください。'
      )
      expect(res.invalidIds).toEqual([1])
    }
  })

  it('実清算計上金額が非有限(Infinity)の場合はNG', () => {
    mockModified = [
      { id: 2, actualAmount: Number.POSITIVE_INFINITY, reason: 'OK' },
    ]
    const { validateUnpaidWithdrawalSubmit } = useUnpaidWithdrawalValidation()
    const res = validateUnpaidWithdrawalSubmit()
    expect(res.ok).toBe(false)
    if (!res.ok) expect(res.invalidIds).toEqual([2])
  })

  it('理由が空または空白のみの場合はNG', () => {
    mockModified = [
      { id: 3, actualAmount: 0, reason: '' },
      { id: 4, actualAmount: 100, reason: '   ' },
    ]
    const { validateUnpaidWithdrawalSubmit } = useUnpaidWithdrawalValidation()
    const res = validateUnpaidWithdrawalSubmit()
    expect(res.ok).toBe(false)
    if (!res.ok) expect(res.invalidIds).toEqual([3, 4])
  })

  it('有効なレコードのみの場合はOK', () => {
    mockModified = [
      { id: 10, actualAmount: 0, reason: 'R1' },
      { id: 11, actualAmount: 12345, reason: 'R2' },
    ]
    const { validateUnpaidWithdrawalSubmit } = useUnpaidWithdrawalValidation()
    const res = validateUnpaidWithdrawalSubmit()
    expect(res.ok).toBe(true)
  })
})
