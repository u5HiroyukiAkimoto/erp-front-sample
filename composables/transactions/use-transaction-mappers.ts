import type { InvoiceTypeId } from '@/components/containers/transactions/types'
import type {
  CreditTaxCategory,
  TaxRate,
} from '@/stores/transactions/types/api'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

// invoice_type -> InvoiceTypeId
export const useTransactionMappers = () => {
  const mapInvoiceTypeId = (v: number): InvoiceTypeId => {
    if (v === 1 || v === 2 || v === 3) return v
    return 1
  }

  // numeric tax_category -> CreditTaxCategory | null
  const mapTaxCategoryFromNumber = (v: number): CreditTaxCategory | null => {
    return v === 1 ? ('TAXABLE_11' as CreditTaxCategory) : null
  }

  // numeric tax_rate -> TaxRate | null
  const mapTaxRateFromNumber = (v: number | null): TaxRate | null => {
    if (v === 1) return 'STANDARD_10'
    if (v === 2) return 'STANDARD_8'
    if (v === 3) return 'REDUCED_8'
    return null
  }

  // CSV の numeric credit_method をフロントの paymentMethod (number[]) に変換
  const mapCsvCreditMethodToNumbers = (v: number): number[] => {
    switch (v) {
      case 1:
        return [CASH_NUM]
      case 2:
        return [ERMC_NUM]
      case 3:
        return [NOTE_PAYMENT_NUM]
      case 4:
        return [CASH_NUM, NOTE_PAYMENT_NUM]
      case 5:
        return [CASH_NUM, ERMC_NUM]
      default:
        return []
    }
  }

  return {
    mapInvoiceTypeId,
    mapTaxCategoryFromNumber,
    mapTaxRateFromNumber,
    mapCsvCreditMethodToNumbers,
  }
}
