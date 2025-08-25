import { describe, it, expect } from 'vitest'
import { useUnpaidValidation } from '@/composables/reports/use-unpaid-validation'
import type { UnpaidItem } from '@/components/containers/reports/edit/unpaid/types'

describe('useUnpaidValidation', () => {
  const { validationRules, validateUnpaidItem, validateUnpaidItems } =
    useUnpaidValidation()

  describe('validationRules', () => {
    describe('payeeName', () => {
      it('空文字の場合はエラーメッセージを返す', () => {
        expect(validationRules.payeeName('')).toBe('発注先を入力してください')
      })

      it('空白のみの場合はエラーメッセージを返す', () => {
        expect(validationRules.payeeName('   ')).toBe(
          '発注先を入力してください'
        )
      })

      it('有効な発注先の場合はtrueを返す', () => {
        expect(validationRules.payeeName('テスト電気株式会社')).toBe(true)
      })
    })

    describe('expectedAmount', () => {
      it('0の場合はエラーメッセージを返す', () => {
        expect(validationRules.expectedAmount(0)).toBe(
          '0より大きい金額を入力してください'
        )
      })

      it('負の値の場合はエラーメッセージを返す', () => {
        expect(validationRules.expectedAmount(-100)).toBe(
          '0より大きい金額を入力してください'
        )
      })

      it('正の値の場合はtrueを返す', () => {
        expect(validationRules.expectedAmount(1000)).toBe(true)
      })
    })

    describe('actualAmount', () => {
      it('負の値の場合はエラーメッセージを返す', () => {
        expect(validationRules.actualAmount(-100)).toBe(
          '0以上の金額を入力してください'
        )
      })

      it('0の場合はtrueを返す', () => {
        expect(validationRules.actualAmount(0)).toBe(true)
      })

      it('正の値の場合はtrueを返す', () => {
        expect(validationRules.actualAmount(1000)).toBe(true)
      })
    })

    describe('dueDate', () => {
      it('空文字の場合はエラーメッセージを返す', () => {
        expect(validationRules.dueDate('')).toBe('入金予定月を選択してください')
      })

      it('有効な年月の場合はtrueを返す', () => {
        expect(validationRules.dueDate('2025-08')).toBe(true)
      })
    })

    describe('reason', () => {
      it('空文字の場合はエラーメッセージを返す', () => {
        expect(validationRules.reason('')).toBe('理由を入力してください')
      })

      it('空白のみの場合はエラーメッセージを返す', () => {
        expect(validationRules.reason('   ')).toBe('理由を入力してください')
      })

      it('有効な理由の場合はtrueを返す', () => {
        expect(validationRules.reason('材料費の遅延')).toBe(true)
      })
    })
  })

  describe('validateUnpaidItem', () => {
    it('有効なアイテムの場合はisValid: trueを返す', () => {
      const validItem: UnpaidItem = {
        id: 1,
        payeeName: 'テスト電気株式会社',
        expectedAmount: 1000,
        actualAmount: 0,
        category: 'material',
        dueDate: '2025-08',
        reason: '材料費の遅延',
      }

      const result = validateUnpaidItem(validItem)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('無効なアイテムの場合はisValid: falseとエラーメッセージを返す', () => {
      const invalidItem: UnpaidItem = {
        id: 1,
        payeeName: '',
        expectedAmount: 0,
        actualAmount: -100,
        category: 'material',
        dueDate: '',
        reason: '',
      }

      const result = validateUnpaidItem(invalidItem)
      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(5)
      expect(result.errors).toContain('発注先を入力してください')
      expect(result.errors).toContain('0より大きい金額を入力してください')
      expect(result.errors).toContain('0以上の金額を入力してください')
      expect(result.errors).toContain('入金予定月を選択してください')
      expect(result.errors).toContain('理由を入力してください')
    })
  })

  describe('validateUnpaidItems', () => {
    it('空配列の場合はisValid: falseを返す', () => {
      const result = validateUnpaidItems([])
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain(
        '少なくとも1つの未払い項目を追加してください'
      )
    })

    it('すべて有効なアイテムの場合はisValid: trueを返す', () => {
      const validItems: UnpaidItem[] = [
        {
          id: 1,
          payeeName: 'テスト電気株式会社',
          expectedAmount: 1000,
          actualAmount: 0,
          category: 'material',
          dueDate: '2025-08',
          reason: '材料費の遅延',
        },
        {
          id: 2,
          payeeName: 'テスト建設株式会社',
          expectedAmount: 2000,
          actualAmount: 0,
          category: 'outsourcing',
          dueDate: '2025-09',
          reason: '外注費の遅延',
        },
      ]

      const result = validateUnpaidItems(validItems)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.itemErrors).toHaveLength(2)
      expect(result.itemErrors[0].isValid).toBe(true)
      expect(result.itemErrors[1].isValid).toBe(true)
    })

    it('一部無効なアイテムがある場合はisValid: falseを返す', () => {
      const mixedItems: UnpaidItem[] = [
        {
          id: 1,
          payeeName: 'テスト電気株式会社',
          expectedAmount: 1000,
          actualAmount: 0,
          category: 'material',
          dueDate: '2025-08',
          reason: '材料費の遅延',
        },
        {
          id: 2,
          payeeName: '',
          expectedAmount: 0,
          actualAmount: 0,
          category: 'outsourcing',
          dueDate: '',
          reason: '',
        },
      ]

      const result = validateUnpaidItems(mixedItems)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('入力内容に不備があります')
      expect(result.itemErrors).toHaveLength(2)
      expect(result.itemErrors[0].isValid).toBe(true)
      expect(result.itemErrors[1].isValid).toBe(false)
    })
  })
})
