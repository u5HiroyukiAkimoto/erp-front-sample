/**
 * CSV 出力用データの型定義
 */
export type TransactionCsvItem = {
  department: string
  project: string
  siteId: string
  client: string
  construction: string
  amount: string
  scheduledDate: string
  billingType: string
  note: string
}
