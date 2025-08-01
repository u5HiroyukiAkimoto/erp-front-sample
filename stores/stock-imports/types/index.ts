export type StockData = {
  id: number // 在庫ID
  departmentName: string // 部署名
  orderId: string // オーダーID
  constructionName: string // 工事名
  outboundAmount: number // 出庫金額
  category: string // 科目
  remarks: string // 備考
}

export type StockFormData = Omit<StockData, 'id'>
