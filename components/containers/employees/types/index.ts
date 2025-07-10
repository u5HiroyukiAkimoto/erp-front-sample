// 部署情報
export type Department = {
  id: number // 部署ID
  code: string // 部署コード
  name: string // 部署名
  abbreviation: string // 部署略称
}

export type Role = {
  id: number // 権限グループID
  name: string // 権限グループ名
}

// 社員データ
export type employeeData = {
  id: number // 社員ID
  number: number // 社員番号
  lastName: string // 姓
  firstName: string // 名
  email: string // メールアドレス
  isActive: boolean // 有効フラグ
  departments: Department[] // 部署情報
  role: Role // 権限グループ情報
  remarks: string // 備考
}

// テーブル表示用の社員データ
export type TableDisplayEmployee = {
  id: number
  employeeNumber: number
  lastName: string
  firstName: string
  fullName: string
  email: string
  departmentName: string[] // 部署名の配列
  remarks: string // 備考
  roleGroup: string // 権限グループ
  status: string // ステータス
}
