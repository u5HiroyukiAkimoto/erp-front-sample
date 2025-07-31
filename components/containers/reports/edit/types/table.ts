type ConstructionStatus = '完成' | '未成'

export type ReportsEditTableItem = {
  id: number
  status: ConstructionStatus
  orderId: string
  projectId: string
  name: string
  salesAmount: number
  subcontractorCost: {
    currentMonth: number
    cumulative: number
    unpaid: number
  }
  materialCost: {
    currentMonth: number
    cumulative: number
    unpaid: number
  }
  profit: number
  remarks: string
}
