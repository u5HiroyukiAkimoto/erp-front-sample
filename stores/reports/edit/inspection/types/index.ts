export type InspectionFormData = {
  materialCost: number
  materialCumulative: number
  outsourcingCost: number
  outsourcingCumulative: number
}

export type Inspection = {
  id: number
  recordingDate: string
  outsourcingCost: number
  outsourcingCumulative: number
  materialCost: number
  materialCumulative: number
}
