export type InspectionApi = {
  id: number
  material_cost: number
  outsourcing_cost: number
  construction_financial_id: string
  employee_id: number
  last_name: string
  first_name: string
  created_at: string
  updated_at: string
}

export type CreateInspectionRequest = {
  material_cost: number
  outsourcing_cost: number
  construction_financial_id: string
}

export type UpdateInspectionRequest = {
  id: number
  material_cost: number
  outsourcing_cost: number
  construction_financial_id: string
}
