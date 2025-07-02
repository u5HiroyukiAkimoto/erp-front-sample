import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

/**
 * テーブルアイテムのソート機能を提供するcomposable
 *
 * 表示順序:
 * 入金・出金
 *  ┗ 正 or 負
 *    ┗ 作成日
 */
export const useTableSort = (items: Ref<TableItem[]>) => {
  /**
   * カスタムソート関数
   * 1. 入金・出金での比較（入金が先、出金が後）
   * 2. 正 or 負での比較（正の値が先、負の値が後）
   * 3. 作成日での比較（新しい順）
   */
  const sortedItems = computed(() => {
    return [...items.value].sort((a, b) => {
      // 1. 入金・出金での比較（入金が先、出金が後）
      if (a.type !== b.type) {
        return a.type === '入金' ? -1 : 1
      }

      // 2. 正 or 負での比較（正の値が先、負の値が後）
      const aIsPositive = a.invoiceAmountPreTax >= 0
      const bIsPositive = b.invoiceAmountPreTax >= 0
      if (aIsPositive !== bIsPositive) {
        return aIsPositive ? -1 : 1
      }

      // 3. 作成日での比較（新しい順）
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  })

  return {
    sortedItems,
  }
}
