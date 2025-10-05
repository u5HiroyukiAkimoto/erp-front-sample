import type { orderStatusCategory } from '@/stores/orders/types/api'

// CSVインポート後にテーブルで表示するための最小フィールドセット
// API の OrderApiResponse をそのままキャメルケースにしたもの
export type OrderCsvCompletedData = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  siteId: string // サイトコード
  projectName: string // プロジェクト名
  supplierName: string // 取引先名
  orderStatusId: orderStatusCategory // 工事の状態ID
  creditsCount: number | null // 入金件数
  debitsCount: number | null // 出金件数
  createdAt: string // 作成日時
  updatedAt: string // 更新日時

  // 表示用のソートID（任意）
  viewNumber?: number
}
