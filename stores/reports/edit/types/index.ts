export type ConstructionFinancialData = {
  id: number
  orderId: number
  salesAmount: number
  outsourcingCost: number
  outsourcingCumulative: number
  outsourcingUnpaid: number
  materialCost: number
  materialCumulative: number
  materialUnpaid: number
  recordingDate: string
  profitMargin: number
  isDone: boolean
  remarks: string
  createdAt: string
  updatedAt: string
}

export type InspectionUpdateParams = {
  materialCost: number
  outsourcingCost: number
}
