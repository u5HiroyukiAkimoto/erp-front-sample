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

  const isInMutualAidLabel = (isInMutualAid: number) => {
    switch (isInMutualAid) {
      case 1:
        return '○'
      case 2:
        return '✕'
      default:
        return '✕'
    }
  }
  return {
    accountTypeLabel,
    isInMutualAidLabel,
  }
}

export const useTableSupplierFormatters = () => {
  const { accountTypeLabel, isInMutualAidLabel } = useFormattingSupplierData()

  const formatAccountType = (value: number): string =>
    value ? accountTypeLabel(value) : '-'

  const formatIsInMutualAid = (value: number): string =>
    value ? isInMutualAidLabel(value) : '-'

  return {
    formatAccountType,
    formatIsInMutualAid,
  }
}
