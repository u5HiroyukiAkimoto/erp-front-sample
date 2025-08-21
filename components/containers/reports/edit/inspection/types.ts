export type InspectionFormData = {
  materialCost: number
  outsourcingCost: number
  remarks?: string
}

export type InspectionFormProps = {
  currentValues?: {
    materialCost: number
    materialCumulative: number
    outsourcingCost: number
    outsourcingCumulative: number
  }
}
