import { describe, it, expect } from 'vitest'
import { useTransactionMappers } from '~/composables/transactions/use-transaction-mappers'

describe('useTransactionMappers', () => {
  const {
    mapInvoiceTypeId,
    mapTaxCategoryFromNumber,
    mapTaxRateFromNumber,
    mapCsvCreditMethodToNumbers,
  } = useTransactionMappers()

  describe('mapInvoiceTypeId', () => {
    it('returns valid ids 1,2,3 as-is', () => {
      expect(mapInvoiceTypeId(1)).toBe(1)
      expect(mapInvoiceTypeId(2)).toBe(2)
      expect(mapInvoiceTypeId(3)).toBe(3)
    })

    it('defaults to 1 for unknown values', () => {
      expect(mapInvoiceTypeId(0)).toBe(1)
      expect(mapInvoiceTypeId(999)).toBe(1)
      expect(mapInvoiceTypeId(-1)).toBe(1)
    })
  })

  describe('mapTaxCategoryFromNumber', () => {
    it('maps 1 to TAXABLE_11', () => {
      expect(mapTaxCategoryFromNumber(1)).toBe('TAXABLE_11')
    })

    it('returns null for other numbers', () => {
      expect(mapTaxCategoryFromNumber(0)).toBeNull()
      expect(mapTaxCategoryFromNumber(2)).toBeNull()
      expect(mapTaxCategoryFromNumber(-1)).toBeNull()
    })
  })

  describe('mapTaxRateFromNumber', () => {
    it('maps 1,2,3 to corresponding rates', () => {
      expect(mapTaxRateFromNumber(1)).toBe('STANDARD_10')
      expect(mapTaxRateFromNumber(2)).toBe('STANDARD_8')
      expect(mapTaxRateFromNumber(3)).toBe('REDUCED_8')
    })

    it('returns null for null or unknown', () => {
      expect(mapTaxRateFromNumber(null)).toBeNull()
      expect(mapTaxRateFromNumber(0)).toBeNull()
      expect(mapTaxRateFromNumber(999)).toBeNull()
    })
  })

  describe('mapCsvCreditMethodToNumbers', () => {
    it('maps CSV codes to payment method arrays', () => {
      expect(mapCsvCreditMethodToNumbers(1)).toEqual([1])
      expect(mapCsvCreditMethodToNumbers(2)).toEqual([2])
      expect(mapCsvCreditMethodToNumbers(3)).toEqual([3])
      expect(mapCsvCreditMethodToNumbers(4)).toEqual([1, 3])
      expect(mapCsvCreditMethodToNumbers(5)).toEqual([1, 2])
    })

    it('returns empty array for unknown codes', () => {
      expect(mapCsvCreditMethodToNumbers(0)).toEqual([])
      expect(mapCsvCreditMethodToNumbers(999)).toEqual([])
    })
  })
})
