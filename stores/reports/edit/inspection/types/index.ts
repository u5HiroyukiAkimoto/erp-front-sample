export type InspectionFormData = {
  materialCost: number
  materialCumulative: number
  outsourcingCost: number
  outsourcingCumulative: number
}

export type Inspection = {
  id: number
  materialCost: number
  outsourcingCost: number
  constructionFinancialId: string
  employeeId: number
  lastName: string
  firstName: string
  createdAt: string
  updatedAt: string
}
