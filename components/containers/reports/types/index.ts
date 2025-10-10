export type ReportsData = {
  id: number // 完成未成工事ID
  orderCode: string
  orderEmployeeId: number
  orderId: number
  orderIsSbRelated: boolean
  orderName: string
  orderStatusId: number
  orderProjectId: number
  orderSiteId: string
  salesAmount: number // 売上金額
  outsourcingCost: number // 外注費 当月発生
  outsourcingCumulative: number // 外注費 累計
  outsourcingUnpaid: number // 外注費 未払
  materialCost: number // 材料費 当月発生
  materialCumulative: number // 材料費 累計
  materialUnpaid: number // 材料費 未払
  projectId: number
  projectCode: string
  projectName: string
  recordingDate: string // 計上日
  profitMargin: number // 利益率
  isDone: boolean // 完了フラグ
  remarks: string // 備考
  scheduledInspectionDate: string // 検収予定月
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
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
