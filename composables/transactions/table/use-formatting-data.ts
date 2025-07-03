import dayjs from 'dayjs'
import type {
  CreditTaxCategory,
  DebitTaxCategory,
  TaxRate,
  PaymentCategory,
} from '~/stores/transactions/types/api'

export const useFormattingData = () => {
  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return '-'

    const d = dayjs(dateString, 'YYYY-MM-DD')
    if (!d.isValid()) return '-'

    return d.format('YYYY/MM/DD')
  }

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
    formatDate,
    taxCategoryLabel,
    taxRateLabel,
    paymentMethodLabel,
  }
}

export const useTableFormatters = () => {
  const { taxCategoryLabel, taxRateLabel, paymentMethodLabel } =
    useFormattingData()

  const formatDate = (value: string | null | undefined): string =>
    value ? dayjs(value).format('YYYY/MM/DD') : '-'

  const formatDateTime = (value: string | null | undefined): string =>
    value ? dayjs(value).format('YYYY/MM/DD HH:mm') : '-'

  const formatAmount = (value: number | null | undefined): string =>
    value !== null && value !== undefined ? value.toLocaleString() : '-'

  const formatBooleanCircle = (value: boolean | null | undefined): string =>
    value === true ? '〇' : '✕'

  const formatTaxCategory = (
    value: CreditTaxCategory | DebitTaxCategory | null | undefined
  ): string => (value ? taxCategoryLabel(value as CreditTaxCategory) : '-')

  const formatTaxRate = (value: TaxRate | null | undefined): string =>
    value ? taxRateLabel(value) : '-'

  const formatPaymentMethod = (
    value: PaymentCategory | null | undefined
  ): string => (value ? paymentMethodLabel(value) : '-')

  const formatTextOrDash = (
    value: string | number | null | undefined
  ): string =>
    value !== null && value !== undefined && value !== '' ? String(value) : '-'

  return {
    formatDate,
    formatDateTime,
    formatAmount,
    formatBooleanCircle,
    formatTaxCategory,
    formatTaxRate,
    formatPaymentMethod,
    formatTextOrDash,
  }
}
