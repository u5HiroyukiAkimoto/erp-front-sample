export type SearchConditions = {
  recordingDate: string | Date // 対象年月
  departmentId: number | null // 部門ID
}

export type DepartmentOption = {
  value: number
  title: string
}
