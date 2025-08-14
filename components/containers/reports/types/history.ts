import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
} from '~/stores/transactions/types/api'

/**
 * 入出金履歴表示用の統合型（テーブル表示用に簡略化）
 */
export type TransactionHistoryItem = {
  id: string
  type: '入金' | '出金'
  supplierName: string
  amountPreTax: number
  categoryName: string // 区分（材料費/外注費など）
  recordingDate: string // 該当月の判定に使用
  month: string // 該当月（YYYY-MM形式）
}

/**
 * 入出金履歴API取得用のクエリパラメータ
 */
export type TransactionHistoryParams = {
  'order-ids': string[]
}

/**
 * 入出金履歴API レスポンス型
 */
export type TransactionHistoryResponse = {
  credits: GetCreditApiResponse[]
  debits: GetDebitApiResponse[]
}
