export type StockData = {
  id: number // 在庫ID
  orderId: string // オーダーID
  amountPreTax: number // 出庫金額
  recordingDate: string // 計上日
  employeeId: string // 作成者ID
  createdAt: string // 在庫出庫作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式）

  // departmentName: string // 部署名
  // orderId: string // オーダーID
  // constructionName: string // 工事名
  // outboundAmount: number
  // category: string // 科目
  // remarks: string // 備考
}

export type StockFormData = {
  fileName: string
}
