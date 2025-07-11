import type { Department, RoleGroup } from '@/stores/employees/types/api'

// 社員データ
export type EmployeeEditData = {
  id: number // 社員ID
  number: number | null // 社員番号
  lastName: string // 姓
  firstName: string // 名
  email: string // メールアドレス
  isActive: boolean // 有効フラグ
  departmentIds: number[] | null // 部署IDの配列
  roleId: number | null // 権限グループID
  remarks: string // 備考
}

export type EmployeeDisplayData = {
  id: number // 社員ID
  number: number | null // 社員番号
  lastName: string // 姓
  firstName: string // 名
  email: string // メールアドレス
  isActive: boolean // 有効フラグ
  departments: Department[] // 部署情報
  roleGroup?: RoleGroup | null // 権限グループ情報（オプション）
  remarks?: string // 備考
}

type BaseAutoCompleteOption = {
  value: number
  label?: number
  title: string
}

export type DepartmentOption = BaseAutoCompleteOption
export type RoleGroupOption = BaseAutoCompleteOption
