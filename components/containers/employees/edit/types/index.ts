export type EmployeeData = {
  id: number | null // ユーザーID
  lastName: string // 姓
  firstName: string // 名
  employeeNumber: string // 社員番号
  email: string // メールアドレス
  departmentName: number | null // 所属部署
  authorityGroup: number | null // 権限グループ
}

type BaseAutoCompleteOption = {
  value: number
  label?: number
  title: string
}

export type DepartmentOption = BaseAutoCompleteOption
export type AuthorityGroupOption = BaseAutoCompleteOption
