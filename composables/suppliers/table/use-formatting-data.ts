export const useFormattingSupplierData = () => {
  const accountTypeLabel = (category?: string | null) => {
    if (!category) {
      return '-'
    }

    switch (category) {
      case '1':
        return '普通'
      case '2':
        return '当座'
      case '3':
        return '貯蓄'
      case '4':
        return '定期'
      default:
        return '-'
    }
  }
  const supplierTypeLabel = (category: number) => {
    switch (category) {
      case 1:
        return '売上'
      case 2:
        return '支払い'
      default:
        return '売上'
    }
  }
  return {
    accountTypeLabel,
    supplierTypeLabel,
  }
}

export const useTableSupplierFormatters = () => {
  const { accountTypeLabel, supplierTypeLabel } = useFormattingSupplierData()

  const formatAccountType = (value?: string | null): string =>
    accountTypeLabel(value)

  const formatSupplierType = (value: number): string => supplierTypeLabel(value)

  return {
    formatAccountType,
    formatSupplierType,
  }
}
