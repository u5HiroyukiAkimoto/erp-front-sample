export type CreateInspectionRequest = {
  order_id: number
  recording_date: string
  outsourcing_cost: number
  outsourcing_cumulative: number
  material_cost: number
  material_cumulative: number
}

export type UpdateInspectionRequest = {
  finished_finance_id: number
  recording_date: string
  outsourcing_cost: number
  outsourcing_cumulative: number
  material_cost: number
  material_cumulative: number
}
