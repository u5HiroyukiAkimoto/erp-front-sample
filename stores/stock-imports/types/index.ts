export type StockData = {
  id: number // 在庫ID
  departmentName: string // 部署名
  orderId: string // オーダーID
  outboundAmount: number // 出庫金額
  category: string // 科目
  stockCode: string // 在庫管理コード
  stockValue: number // 月末在庫高
  remarks: string // 備考
}

export type StockFormData = Omit<StockData, 'id' | 'createdAt' | 'updatedAt'>
