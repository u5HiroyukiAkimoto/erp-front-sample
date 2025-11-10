export type SearchConditions = {
  recordingDate: string | Date // 対象年月
  departmentIds: number[] | null // 部門ID
  locationId: number | null // 拠点ID
}

export type DepartmentOption = {
  value: number
  title: string
}

export type LocationOption = {
  value: number
  title: string
}
