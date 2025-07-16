// 社員検索条件
export type SearchEmployees = {
  departmentId: number | null // 所属部署
  lastName: string // 姓
  firstName: string // 名
  email: string // メールアドレス
  roleId: number | null // 権限グループID
  remarks: string // 備考
}

export type DepartmentOption = {
  value: number
  title: string
}
export type RoleGroupOption = {
  value: number
  title: string
}
