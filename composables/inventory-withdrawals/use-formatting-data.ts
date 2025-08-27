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

  type InventoryCategoryChip = {
    label: string
    color: string
  }

  const getInventoryCategoryChip = (value: number): InventoryCategoryChip => {
    switch (value) {
      case 1:
        return {
          label: inventoryCategoryTypeLabel(1),
          color: 'primaryDark', // 未完成工事受入金: 青系
        }
      case 2:
        return {
          label: inventoryCategoryTypeLabel(2),
          color: 'success', // 完成工事高: 緑系
        }
      case 3:
        return {
          label: inventoryCategoryTypeLabel(3),
          color: 'warning', // 外注: 注意喚起の黄系
        }
      case 4:
        return {
          label: inventoryCategoryTypeLabel(4),
          color: 'info', // 材料: 補助情報の水色系
        }
      case 5:
        return {
          label: inventoryCategoryTypeLabel(5),
          color: 'error', // 立替: 赤系
        }
      default:
        return {
          label: '-',
          color: 'gray',
        }
    }
  }

  return {
    formatInventoryCategoryType,
    getInventoryCategoryChip,
  }
}
