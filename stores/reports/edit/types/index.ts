type ConstructionStatus = '完成' | '未成'

export type ReportsEditData = {
  id: string
  departmentId: number
  status: ConstructionStatus // FIXME: テーブル設計にはない値なので同判断するか確認
  departmentCode: string
  departmentName: string
  projectId: number
  projectName: string
  projectCode: string
  orderId: number
  orderCode: string
  orderName: string
  salesAmount: number
  subcontractingCostMonthly: number
  subcontractingCostCumulative: number
  subcontractingCostUnpaid: number
  materialCostMonthly: number
  materialCostCumulative: number
  materialCostUnpaid: number
  profitMargin: number
  recordingDate: string
  remarks: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

export type InspectionUpdateParams = {
  materialCost: number
  subcontractingCost: number
}
