import type {
  CreditTaxCategory,
  DebitTaxCategory,
  TaxRate,
  TaxCode,
  PaymentCategory,
} from '~/stores/transactions/types/api'

export const useFormattingTransactionData = () => {
  const taxCategoryLabel = (category: DebitTaxCategory | CreditTaxCategory) => {
    switch (category) {
      case 'TAXABLE_31':
        return '課税'
      case 'TAXABLE_11':
        return '課税'
      case 'NON_TAXABLE_0':
        return '非課税'
      default:
        return '-'
    }
  }

  const taxRateLabel = (rate: TaxRate | '') => {
    if (rate === '') return '-'
    switch (rate) {
      case 'STANDARD_8':
        return '8%'
      case 'STANDARD_10':
        return '10%'
      case 'REDUCED_8':
        return '減税8%'
      default:
        return '-'
    }
  }

  const paymentMethodLabel = (method: PaymentCategory) => {
    switch (method) {
      case 'CASH':
        return '現金のみ'
      case 'BILL':
        return '手形のみ'
      case 'ELECTRONIC_BILL':
        return 'でんさいのみ'
      case 'CASH_AND_BILL':
        return '現金と手形'
      case 'CASH_AND_ELECTRONIC_BILL':
        return '現金とでんさい'
      default:
        return '-'
    }
  }
  return {
    taxCategoryLabel,
    taxRateLabel,
    paymentMethodLabel,
  }
}

export const useTableTransactionFormatters = () => {
  const { taxCategoryLabel, taxRateLabel, paymentMethodLabel } =
    useFormattingTransactionData()

  const formatTaxCategory = (
    value: CreditTaxCategory | DebitTaxCategory | null | undefined
  ): string => (value ? taxCategoryLabel(value as CreditTaxCategory) : '-')

  const formatTaxRate = (value: TaxRate | null | undefined): string =>
    value ? taxRateLabel(value) : '-'

  const formatTaxCode = (value: TaxCode | null | undefined): string =>
    value ?? '-'

  const formatPaymentMethod = (
    value: PaymentCategory | null | undefined
  ): string => (value ? paymentMethodLabel(value) : '-')

  return {
    formatTaxCategory,
    formatTaxRate,
    formatTaxCode,
    formatPaymentMethod,
  }
}
