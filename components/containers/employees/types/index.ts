// 部署情報
export type Department = {
  id: number // 部署ID
  code: string // 部署コード
  name: string // 部署名
  abbreviation: string // 部署略称
}

// 社員データ
export type employeeData = {
  id: number // 社員ID
  number: number // 社員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  is_active: boolean // 有効フラグ
  departments: Department[] // 部署情報
}

// テーブル表示用の社員データ
export type TableDisplayUser = {
  id: number
  userNumber: number
  lastName: string
  firstName: string
  fullName: string
  email: string
  departmentName: string // 部署名（複数の場合はカンマ区切り）
  positionName: string // 役職名
  authorityGroup: string // 権限グループ
  status: string // ステータス
}
