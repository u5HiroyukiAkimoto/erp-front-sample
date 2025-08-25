export const useFormattingInventoryData = () => {
  const inventoryCategoryTypeLabel = (category: number) => {
    switch (category) {
      case 1:
        return '未完成工事受入金'
      case 2:
        return '完成工事高'
      case 3:
        return '外注'
      case 4:
        return '材料'
      case 5:
        return '立替'
      default:
        return '-'
    }
  }
  return {
    inventoryCategoryTypeLabel,
  }
}

export const useTableInventoryFormatters = () => {
  const { inventoryCategoryTypeLabel } = useFormattingInventoryData()

  const formatInventoryCategoryType = (value: number): string =>
    inventoryCategoryTypeLabel(value)

  return {
    formatInventoryCategoryType,
  }
}
