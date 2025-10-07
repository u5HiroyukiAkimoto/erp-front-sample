import { describe, it, expect } from 'vitest'
import { useTaxCalculation } from '~/composables/transactions/use-tax-calculation'

describe('useTaxCalculation', () => {
  const {
    calculateTaxFromTotal,
    getTaxRateValue,
    calculateQualifiedTax,
    calculateNonQualifiedTax,
  } = useTaxCalculation()

  describe('getTaxRateValue', () => {
    it('STANDARD_10の場合は0.1を返す', () => {
      expect(getTaxRateValue('STANDARD_10')).toBe(0.1)
    })

    it('REDUCED_8の場合は0.08を返す', () => {
      expect(getTaxRateValue('REDUCED_8')).toBe(0.08)
    })

    it('STANDARD_8の場合は0.08を返す', () => {
      expect(getTaxRateValue('STANDARD_8')).toBe(0.08)
    })

    it('nullの場合は0を返す', () => {
      expect(getTaxRateValue(null)).toBe(0)
    })

    it('不明な値の場合は0を返す', () => {
      expect(getTaxRateValue('UNKNOWN')).toBe(0)
    })
  })

  describe('calculateQualifiedTax', () => {
    it('適格事業者の税額計算（10%・11,000円の場合）', () => {
      const result = calculateQualifiedTax(11000, 0.1)
      expect(result.totalAmount).toBe(10000)
      expect(result.tax).toBe(1000)
    })

    it('適格事業者の税額計算（8%・10,800円の場合）', () => {
      const result = calculateQualifiedTax(10800, 0.08)
      expect(result.totalAmount).toBe(10000)
      expect(result.tax).toBe(800)
    })

    it('小数点計算の確認（10%・11,111円の場合）', () => {
      const result = calculateQualifiedTax(11111, 0.1)
      expect(result.totalAmount).toBe(10100.9091)
      expect(result.tax).toBe(1010.0909)
    })
  })

  describe('calculateNonQualifiedTax', () => {
    it('非適格事業者の税額計算（10%・11,000円・過渡期80%の場合）', () => {
      const result = calculateNonQualifiedTax(11000, 0.1, 0.8)
      expect(result.totalAmount).toBe(10200)
      expect(result.tax).toBe(800)
      expect(result.dispTax).toBe(1000)
      expect(result.actualTax).toBe(800)
    })

    it('非適格事業者の税額計算（10%・11,000円・将来50%の場合）', () => {
      const result = calculateNonQualifiedTax(11000, 0.1, 0.5)
      expect(result.totalAmount).toBe(10500)
      expect(result.tax).toBe(500)
      expect(result.dispTax).toBe(1000)
      expect(result.actualTax).toBe(500)
    })

    it('非適格事業者の税額計算（8%・10,800円・過渡期80%の場合）', () => {
      const result = calculateNonQualifiedTax(10800, 0.08, 0.8)
      expect(result.totalAmount).toBe(10160)
      expect(result.tax).toBe(640)
      expect(result.dispTax).toBe(800)
      expect(result.actualTax).toBe(640)
    })
  })

  describe('calculateTaxFromTotal', () => {
    it('適格事業者の場合（10%・11,000円）', () => {
      const result = calculateTaxFromTotal(11000, 'STANDARD_10', true)
      expect(result.withTaxAmount).toBe(10000)
      expect(result.taxAmount).toBe(1000)
      expect(result.isNonTaxable).toBe(false)
      expect(result.isQualified).toBe(true)
    })

    it('非適格事業者の場合（10%・11,000円・過渡期80%）', () => {
      const result = calculateTaxFromTotal(11000, 'STANDARD_10', false, 0.8)
      expect(result.withTaxAmount).toBe(10200)
      expect(result.taxAmount).toBe(800)
      expect(result.dispTaxAmount).toBe(1000)
      expect(result.actualTaxAmount).toBe(800)
      expect(result.isNonTaxable).toBe(false)
      expect(result.isQualified).toBe(false)
    })

    it('非課税の場合', () => {
      const result = calculateTaxFromTotal(10000, 'NON_TAXABLE_0', true)
      expect(result.withTaxAmount).toBe(10000)
      expect(result.taxAmount).toBe(0)
      expect(result.isNonTaxable).toBe(true)
    })

    it('税率がnullの場合', () => {
      const result = calculateTaxFromTotal(10000, null, true)
      expect(result.withTaxAmount).toBe(10000)
      expect(result.taxAmount).toBe(0)
      expect(result.isNonTaxable).toBe(true)
    })
  })

  describe('実際の計算例', () => {
    it('仕様書記載の計算例：10%・80% 過渡期 (T＝11,000)', () => {
      const result = calculateNonQualifiedTax(11000, 0.1, 0.8)

      // base=10,000.0000
      expect(result.totalAmount).toBe(10200) // cost = T - actualTax = 11000 - 800
      expect(result.dispTax).toBe(1000) // dispTax = T - base = 11000 - 10000
      expect(result.actualTax).toBe(800) // actualTax = dispTax × p = 1000 × 0.8
      expect(result.tax).toBe(800) // 実際の税額
    })
  })
})
