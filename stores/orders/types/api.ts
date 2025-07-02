export type OrderApiResponse = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site_code: string // サイトコード
  project_name: string // プロジェクト名
  supplier_name: string // 取引先名
  credits_count: number // 入金件数
  debits_count: number // 出金件数
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

type Site = {
  id: number // サイトID
  code: string // サイトコード
}

type Project = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
}

export type GetOrdersParams = {
  'department-id'?: string // 部門ID
  code?: string // オーダーコード(オーダー番号)
  name?: string // オーダー名(工事名)
  'site-code'?: string // サイトコード
  'project-name'?: string // プロジェクト名
  'construction-status'?: string // 工事ステータス
  'manager-name'?: string // 担当者名
}

// "employee": {
// "id": 1,
// "last_name": "山田",
// "first_name": "太郎",
// "number": 11111,
// "email": "test1@gmail.com"
// },

type Employee = {
  id: number // 社員ID
  last_name: string // 姓
  first_name: string // 名
  number: number // 社員番号
  email: string // メールアドレス
}

export type GetOrderResponseById = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site: Site | null // サイト情報
  project: Project // プロジェクト情報
  employee: Employee // 担当者情報
  is_sb_related: boolean // SB関連フラグ
  order_status_id: number // 工事ステータスID
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

export type UpdateOrderRequestBody = {
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site_id: number // サイトID
  project_id: number // プロジェクトID
  order_status_id: number // 工事ステータスID
  is_sb_related: boolean // SB関連フラグ
}
