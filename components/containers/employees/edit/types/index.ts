// 社員データ
export type employeeEditData = {
  id: number // 社員ID
  number: number | null // 社員番号
  lastName: string // 姓
  firstName: string // 名
  email: string // メールアドレス
  isActive: boolean // 有効フラグ
  departmentIds: number[] | null // 部署IDの配列
  roleGroupId: number | null // 権限グループID
}

type BaseAutoCompleteOption = {
  value: number
  label?: number
  title: string
}

export type DepartmentOption = BaseAutoCompleteOption
export type RoleGroupOption = BaseAutoCompleteOption
