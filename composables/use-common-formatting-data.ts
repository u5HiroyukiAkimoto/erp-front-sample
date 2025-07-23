import dayjs from 'dayjs'

export const useTableFormatters = () => {
  const formatDate = (value: string | null | undefined): string =>
    value ? dayjs(value).format('YYYY/MM/DD') : '-'

  const formatDateTime = (value: string | null | undefined): string =>
    value ? dayjs(value).format('YYYY/MM/DD HH:mm') : '-'

  const formatAmount = (value: number | null | undefined): string =>
    value !== null && value !== undefined ? value.toLocaleString() : '-'

  const formatBooleanCircle = (value: boolean | null | undefined): string =>
    value === true ? '〇' : '✕'

  const formatTextOrDash = (
    value: string | number | null | undefined
  ): string =>
    value !== null && value !== undefined && value !== '' ? String(value) : '-'

  const formatPercentage = (value: number | null | undefined): string =>
    value !== null && value !== undefined ? `${value}%` : '-'

  return {
    formatDate,
    formatDateTime,
    formatAmount,
    formatBooleanCircle,
    formatTextOrDash,
    formatPercentage,
  }
}
