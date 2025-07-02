export type TableItem = {
  id: string
  dbId: string // データベースのIDを保持するためのフィールド
  code: string
  type: '入金' | '出金'
  department: string
  project: string
  siteCode: string
  orderId: string
  constructionName: string
  supplierName: string
  invoiceAmountPreTax: number
  recordingDate: string
  createdAt: string // ソート用のキー
  isOffsetRecord: boolean // 相殺レコードフラグ（DB保存除外用）
  isSaveWaiting?: boolean // 保存待ちフラグ（オプション）
}
