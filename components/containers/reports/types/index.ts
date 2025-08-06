export type ReportsData = {
  id: string // レポートID
  departmentId: number // 部門 ID
  status: string
  departmentCode: string // 部門コード
  departmentName: string // 部門名
  projectId: number // プロジェクト ID
  projectName: string // プロジェクト名
  projectCode: string // プロジェクトコード
  orderId: number // オーダーID
  orderCode: string // オーダーコード
  orderName: string // 工事名
  salesAmount: number // 売上金額
  subcontractingCostMonthly: number // 外注費 当月発生
  subcontractingCostCumulative: number // 外注費 累計
  subcontractingCostUnpaid: number // 外注費 未払
  materialCostMonthly: number // 材料費 当月発生
  materialCostCumulative: number // 材料費 累計
  materialCostUnpaid: number // 材料費 未払
  profitMargin: number // 差益
  recordingDate: string // 計上日
  remarks: string // 備考
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
  deletedAt: string | null // 削除日時
}

export type TableDisplayReport = {
  status: string
  orderId: number // オーダーID
  orderName: string // 工事名
  salesAmount: number // 売上金額
  subcontractingCostMonthly: number // 外注費 当月発生
  subcontractingCostCumulative: number // 外注費 累計
  subcontractingCostUnpaid: number // 外注費 未払
  materialCostMonthly: number // 材料費 当月発生
  materialCostCumulative: number // 材料費 累計
  materialCostUnpaid: number // 材料費 未払
  profitMargin: number // 差益
}
