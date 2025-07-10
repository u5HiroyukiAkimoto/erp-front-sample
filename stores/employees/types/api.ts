// 部署情報
export type Department = {
  id: number // 部署ID
  code: string // 部署コード
  name: string // 部署名
  abbreviation: string // 部署略称
}

// 権限グループ情報
export type RoleGroup = {
  id: number // 権限グループID
  name: string // 権限グループ名
}

// 社員情報（詳細）
export type Employee = {
  id: number // 社員ID
  number: number // 社員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  is_active: boolean // 有効フラグ
  departments: Department[] // 部署情報
  role_group?: RoleGroup | null // 権限グループ情報（オプション）
  remarks?: string // 備考
}

// 社員一覧のレスポンス型
export type GetEmployeesResponse = Employee[]

// 社員詳細のレスポンス型
export type GetEmployeeResponse = Employee

// 社員作成のリクエスト型
export type CreateEmployeeRequest = {
  number: number // 社員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  department_ids: number[] // 部署IDの配列
  role_id: number | null // オプションの権限グループID
  remarks?: string // 備考
}

// 社員更新のリクエスト型
export type UpdateEmployeeRequest = {
  number: number // 社員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  is_active: boolean // 有効フラグ
  department_ids: number[] // 部署IDの配列
  role_id: number | null // オプションの権限グループID
  remarks?: string // 備考
}

// 共通成功レスポンス型
export type CommonSuccessResponse = {}

// エラーレスポンス型
export type ErrorResponse = {
  code: string // エラーコード
  message: string // エラーメッセージ
}
