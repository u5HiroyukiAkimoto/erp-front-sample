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

export type GetOrderResponseById = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site: Site | null // サイト情報
  project: Project // プロジェクト情報
  is_sb_related: boolean // SB関連フラグ
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

export type UpdateOrderRequestBody = {
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site_id: number // サイトID
  project_id: number // プロジェクトID
  is_sb_related: boolean // SB関連フラグ
}
