export const useFormattingSupplierData = () => {
  const accountTypeLabel = (category: number) => {
    switch (category) {
      case 1:
        return '普通'
      case 2:
        return '当座'
      case 3:
        return '貯蓄'
      case 4:
        return '定期'
      default:
        return '普通'
    }
  }
  return {
    accountTypeLabel,
  }
}

export const useTableSupplierFormatters = () => {
  const { accountTypeLabel } = useFormattingSupplierData()

  const formatAccountType = (value: number): string =>
    value ? accountTypeLabel(value) : '-'

  return {
    formatAccountType,
  }
}
