import type { GetUploadStatusResponse } from '~/stores/types/job.ts'
/**
 * 工事の状態ID
 * 1: 工事開始前
 * 2: 進行中
 * 3: 完了
 * 4: 中断（保留）
 * 5: 中止
 */
export type orderStatusCategory = 1 | 2 | 3 | 4 | 5 // 工事の状態ID

export type OrderApiResponse = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site_id: string // サイトコード
  order_status_id: orderStatusCategory // 工事の状態ID
  project_name: string // プロジェクト名
  supplier_name: string // 取引先名
  credits_count: number // 入金件数
  debits_count: number // 出金件数
  created_at: string // 作成日時
  updated_at: string // 更新日時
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
  'site-id'?: string // サイトコード
  'project-name'?: string // プロジェクト名
  'construction-status'?: string // 工事ステータス
  'manager-name'?: string // 担当者名
}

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
  site_id: string // サイトID
  project: Project // プロジェクト情報
  employee: Employee // 担当者情報
  is_sb_related: boolean // SB関連フラグ
  order_status_id: number // 工事ステータスID
  created_at: string // 作成日時
  updated_at: string // 更新日時
  expected_acceptance_date: string // 検収予定月
  is_inventory: boolean // 在庫用オーダーフラグ
}

export type UpdateOrderRequestBody = {
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site_id: string // サイトID
  project_id: number // プロジェクトID
  employee_id: number // 担当者ID
  order_status_id: number // 工事ステータスID
  is_sb_related: boolean // SB関連フラグ
  expected_acceptance_date: string | null // 検収予定月
  is_inventory: boolean // 在庫用オーダーフラグ
}

/**
 * GET /order/csv/jobs/{job_id}/result のレスポンス型
 */
export type GetOrderCsvJobResultResponse = GetUploadStatusResponse & {
  target_records: OrderApiResponse[]
}
