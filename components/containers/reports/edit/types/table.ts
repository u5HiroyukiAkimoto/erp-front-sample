type ConstructionStatus = '完成' | '未成'

export type ReportsEditTableItem = {
  id: number
  status: ConstructionStatus
  orderId: string
  projectId: string
  name: string
  salesAmount: number
  subcontractorCurrentMonth: number
  subcontractorCumulative: number
  subcontractorUnpaid: number
  materialCurrentMonth: number
  materialCumulative: number
  materialUnpaid: number
  profit: number
  remarks: string
}
