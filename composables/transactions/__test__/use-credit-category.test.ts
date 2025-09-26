import { describe, it, expect } from 'vitest'
import { useCreditCategory } from '~/composables/transactions/use-credit-category'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

describe('useCreditCategory', () => {
  const { convertCreditCategoryToNumbers, convertCreditCategoryToString } =
    useCreditCategory()

  describe('convertCreditCategoryToNumbers', () => {
    it('maps API strings to numbers', () => {
      expect(convertCreditCategoryToNumbers('CASH')).toEqual([CASH_NUM])
      expect(convertCreditCategoryToNumbers('ELECTRONIC_BILL')).toEqual([
        ERMC_NUM,
      ])
      expect(convertCreditCategoryToNumbers('BILL')).toEqual([NOTE_PAYMENT_NUM])
      expect(convertCreditCategoryToNumbers('CASH_AND_BILL')).toEqual([
        CASH_NUM,
        NOTE_PAYMENT_NUM,
      ])
      expect(
        convertCreditCategoryToNumbers('CASH_AND_ELECTRONIC_BILL')
      ).toEqual([CASH_NUM, ERMC_NUM])
    })

    it('returns empty array for unknown values', () => {
      // @ts-expect-error test invalid input
      expect(convertCreditCategoryToNumbers('UNKNOWN')).toEqual([])
    })
  })

  describe('convertCreditCategoryToString', () => {
    it('maps numbers to API strings', () => {
      expect(convertCreditCategoryToString([CASH_NUM])).toBe('CASH')
      expect(convertCreditCategoryToString([ERMC_NUM])).toBe('ELECTRONIC_BILL')
      expect(convertCreditCategoryToString([NOTE_PAYMENT_NUM])).toBe('BILL')
      expect(convertCreditCategoryToString([CASH_NUM, NOTE_PAYMENT_NUM])).toBe(
        'CASH_AND_BILL'
      )
      expect(convertCreditCategoryToString([CASH_NUM, ERMC_NUM])).toBe(
        'CASH_AND_ELECTRONIC_BILL'
      )
    })

    it('is order-insensitive and handles duplicates', () => {
      expect(convertCreditCategoryToString([NOTE_PAYMENT_NUM, CASH_NUM])).toBe(
        'CASH_AND_BILL'
      )
      expect(
        convertCreditCategoryToString([CASH_NUM, CASH_NUM, ERMC_NUM])
      ).toBe('CASH_AND_ELECTRONIC_BILL')
    })

    it('returns empty string for unknown combinations or empty array', () => {
      expect(convertCreditCategoryToString([])).toBe('')
      // combination that doesn't match any handled cases
      expect(convertCreditCategoryToString([ERMC_NUM, NOTE_PAYMENT_NUM])).toBe(
        ''
      )
    })
  })
})
