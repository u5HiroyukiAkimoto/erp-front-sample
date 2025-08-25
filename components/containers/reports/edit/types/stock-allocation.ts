import type { InventoryCategory } from '~/stores/inventory-withdrawals/types/api'

/**
 * 在庫引き充て処理（材料費）の項目
 */
export type StockAllocationItem = {
  id: string
  processedDate: string // 処理月
  categoryId: InventoryCategory // カテゴリーID
  amount: number // 金額（税抜き）
  remarks: string // 備考
}

/**
 * 在庫引き充て処理（材料費）のサマリー情報
 */
export type StockAllocationSummary = {
  totalAmount: number // 総額（税抜き）
  totalCount: number // 処理件数
  processedMonth: string // 処理月（YYYY-MM形式）
  items: StockAllocationItem[] // 詳細一覧
}

/**
 * 在庫引き充て処理（材料費）コンポーネントのProps
 */
export type StockAllocationProps = {
  loading?: boolean
}
