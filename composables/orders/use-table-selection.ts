import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

/**
 * テーブルアイテムの選択機能を提供するcomposable
 */
export default function useTableSelection(
  items: Ref<TableItem[]>,
  selected: Ref<TableItem['id'][] | undefined>
) {
  // 選択可能なアイテム（相殺レコード以外）を取得
  const selectableItems = computed(() => {
    return items.value.filter(
      (item) =>
        !item.isOffsetRecord &&
        item.type === '出金' &&
        item.invoiceAmountPreTax > 0
    )
  })

  // 全選択状態かどうかを判定
  const isAllSelected = computed(() => {
    if (!selected.value || selectableItems.value.length === 0) return false
    return selectableItems.value.every((item) =>
      selected.value!.includes(item.id)
    )
  })

  // 一部選択状態かどうかを判定
  const isIndeterminate = computed(() => {
    if (!selected.value || selectableItems.value.length === 0) return false
    const selectedCount = selectableItems.value.filter((item) =>
      selected.value!.includes(item.id)
    ).length
    return selectedCount > 0 && selectedCount < selectableItems.value.length
  })

  // チェックボックス表示判定
  const isDisplayCheckbox = (item: TableItem) => {
    if (item.isOffsetRecord) return false // 相殺レコードはチェックボックスを表示しない
    if (item.type === '出金' && item.invoiceAmountPreTax > 0) return true // 出金レコードでinvoiceAmountPreTaxが正の値の場合はチェックボックスを表示
    return false
  }

  // アイテムが選択されているかチェック
  const isItemSelected = (item: TableItem) => {
    return selected.value?.includes(item.id) || false
  }

  // 全選択/全解除をトグル
  const toggleSelectAll = () => {
    if (!selected.value) {
      selected.value = []
    }

    if (isAllSelected.value) {
      // 全解除：選択可能なアイテムを全て選択状態から除外
      selected.value = selected.value.filter(
        (id) => !selectableItems.value.some((item) => item.id === id)
      )
    } else {
      // 全選択：選択可能なアイテムを全て追加（重複は避ける）
      const newSelections = selectableItems.value
        .map((item) => item.id)
        .filter((id) => !selected.value!.includes(id))
      selected.value = [...selected.value, ...newSelections]
    }
  }

  // 選択状態をトグルする関数
  const toggleItemSelection = (item: TableItem) => {
    if (!isDisplayCheckbox(item)) return // 相殺レコードは選択不可

    if (!selected.value) {
      selected.value = []
    }

    const index = selected.value.indexOf(item.id)
    if (index > -1) {
      selected.value.splice(index, 1)
    } else {
      selected.value.push(item.id)
    }
  }

  return {
    selectableItems,
    isAllSelected,
    isIndeterminate,
    isDisplayCheckbox,
    isItemSelected,
    toggleSelectAll,
    toggleItemSelection,
  }
}
