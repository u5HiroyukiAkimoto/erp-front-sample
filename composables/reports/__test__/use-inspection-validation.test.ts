import { describe, it, expect } from 'vitest'
import { useInspectionValidation } from '@/composables/reports/use-inspection-validation'
import type { InspectionFormData } from '@/stores/reports/edit/inspection/types'

describe('useInspectionValidation', () => {
  const { makeValidationRules, validateInspectionForm, formatCurrency } =
    useInspectionValidation()
  const validationRules = makeValidationRules()

  describe('validationRules', () => {
    describe('materialCost', () => {
      it('負の値の場合はエラーメッセージを返す', () => {
        expect(validationRules.materialCost(-100)).toBe(
          '0以上の値を入力してください'
        )
      })

      it('0の場合はtrueを返す', () => {
        expect(validationRules.materialCost(0)).toBe(true)
      })

      it('正の値の場合はtrueを返す', () => {
        expect(validationRules.materialCost(1000)).toBe(true)
      })

      it('空文字の場合はエラーメッセージを返す', () => {
        // 実運用ではフォーム未入力時に 空文字が渡る想定
        // 型チェックの都合上 unknown を介して必要な型にキャストして渡す
        expect(validationRules.materialCost('' as unknown as number | '')).toBe(
          '0以上の値を入力してください'
        )
      })

      it('NaNの場合はエラーメッセージを返す', () => {
        expect(validationRules.materialCost(Number.NaN)).toBe(
          '0以上の値を入力してください'
        )
      })
    })

    describe('outsourcingCost', () => {
      it('負の値の場合はエラーメッセージを返す', () => {
        expect(validationRules.outsourcingCost(-100)).toBe(
          '0以上の値を入力してください'
        )
      })

      it('0の場合はtrueを返す', () => {
        expect(validationRules.outsourcingCost(0)).toBe(true)
      })

      it('正の値の場合はtrueを返す', () => {
        expect(validationRules.outsourcingCost(1000)).toBe(true)
      })
    })

    describe('materialCumulative', () => {
      it('負の値の場合はエラーメッセージを返す', () => {
        expect(validationRules.materialCumulative(-100)).toBe(
          '0以上の値を入力してください'
        )
      })

      it('0の場合はtrueを返す', () => {
        expect(validationRules.materialCumulative(0)).toBe(true)
      })

      it('正の値の場合はtrueを返す', () => {
        expect(validationRules.materialCumulative(1000)).toBe(true)
      })
    })

    describe('outsourcingCumulative', () => {
      it('負の値の場合はエラーメッセージを返す', () => {
        expect(validationRules.outsourcingCumulative(-100)).toBe(
          '0以上の値を入力してください'
        )
      })

      it('0の場合はtrueを返す', () => {
        expect(validationRules.outsourcingCumulative(0)).toBe(true)
      })

      it('正の値の場合はtrueを返す', () => {
        expect(validationRules.outsourcingCumulative(1000)).toBe(true)
      })
    })
  })

  describe('validateInspectionForm', () => {
    it('有効なフォームデータの場合はisValid: trueを返す', () => {
      const validData: InspectionFormData = {
        materialCost: 1000,
        outsourcingCost: 2000,
        materialCumulative: 1000,
        outsourcingCumulative: 2000,
      }

      const result = validateInspectionForm(validData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('材料費のみ有効な場合はisValid: trueを返す', () => {
      const validData: InspectionFormData = {
        materialCost: 1000,
        outsourcingCost: 0,
        materialCumulative: 1000,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(validData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('外注費のみ有効な場合はisValid: trueを返す', () => {
      const validData: InspectionFormData = {
        materialCost: 0,
        outsourcingCost: 2000,
        materialCumulative: 0,
        outsourcingCumulative: 2000,
      }

      const result = validateInspectionForm(validData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('両方が0の場合はisValid: falseを返す', () => {
      const invalidData: InspectionFormData = {
        materialCost: 0,
        outsourcingCost: 0,
        materialCumulative: 0,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(invalidData)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain(
        '材料費または外注費のいずれかは0より大きい値を入力してください'
      )
    })

    it('当月の両方が0だが累計のどちらかが正の場合はisValid: falseを返す（現状の挙動）', () => {
      const invalidData: InspectionFormData = {
        materialCost: 0,
        outsourcingCost: 0,
        materialCumulative: 100,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(invalidData)
      expect(result.isValid).toBe(false)
      // 当月が両方0であることを指摘するメッセージが含まれる
      expect(result.errors).toContain(
        '材料費または外注費のいずれかは0より大きい値を入力してください'
      )
    })

    it('累計が負の値の場合はisValid: falseを返す（累計も個別にチェックする）', () => {
      const data: InspectionFormData = {
        materialCost: 1000,
        outsourcingCost: 0,
        materialCumulative: -100,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(data)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('材料費累計: 0以上の値を入力してください')
    })

    it('当月の金額が累計を超えている場合はエラーになる', () => {
      const data: InspectionFormData = {
        materialCost: 2000,
        outsourcingCost: 0,
        materialCumulative: 1000,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(data)
      expect(result.isValid).toBe(false)
      expect(result.errors).toEqual(
        expect.arrayContaining([
          expect.stringContaining(
            '材料費: 当月の材料費は累計を超えることはできません'
          ),
        ])
      )
    })

    it('材料費が負の値の場合はisValid: falseとエラーメッセージを返す', () => {
      const invalidData: InspectionFormData = {
        materialCost: -100,
        outsourcingCost: 1000,
        materialCumulative: 0,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(invalidData)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('材料費: 0以上の値を入力してください')
    })

    it('外注費が負の値の場合はisValid: falseとエラーメッセージを返す', () => {
      const invalidData: InspectionFormData = {
        materialCost: 1000,
        outsourcingCost: -100,
        materialCumulative: 0,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(invalidData)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('外注費: 0以上の値を入力してください')
    })

    it('両方が負の値の場合は複数のエラーメッセージを返す', () => {
      const invalidData: InspectionFormData = {
        materialCost: -100,
        outsourcingCost: -200,
        materialCumulative: 0,
        outsourcingCumulative: 0,
      }

      const result = validateInspectionForm(invalidData)
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('材料費: 0以上の値を入力してください')
      expect(result.errors).toContain('外注費: 0以上の値を入力してください')
    })
  })

  describe('formatCurrency', () => {
    it('数値を3桁区切りでフォーマットする', () => {
      expect(formatCurrency(1000)).toBe('1,000')
      expect(formatCurrency(1000000)).toBe('1,000,000')
      expect(formatCurrency(0)).toBe('0')
    })

    it('小数点以下は考慮しない（整数想定）', () => {
      expect(formatCurrency(1000.5)).toBe('1,000.5')
    })
  })
})
