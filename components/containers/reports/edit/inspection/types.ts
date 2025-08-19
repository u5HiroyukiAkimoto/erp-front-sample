export type InspectionFormData = {
  materialCost: number
  outsourcingCost: number
  remarks?: string
}

export type InspectionFormProps = {
  currentMaterialCost: number
  currentOutsourcingCost: number
  currentMaterialCumulative: number
  currentOutsourcingCumulative: number
}
