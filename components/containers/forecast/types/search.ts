export type SearchConditions = {
  recordingMonth: string | Date // 計上日（開始日）
  departmentId: string | null // 部門ID
}

export type DepartmentOption = {
  value: number
  title: string
}
