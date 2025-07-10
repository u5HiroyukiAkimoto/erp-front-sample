export type RolesApiResponse = {
  id: number // 権限ID
  name: string // 権限グループ名
  credit_debit_access: boolean // 入出金管理を利用できるかどうか
  report_access: boolean // 報告書作成を利用できるかどうか
  inventory_access: boolean // 在庫関連を利用できるかどうか
  edit_order_access: boolean // オーダーID登録・編集を利用できるかどうか
  transfer_order_access: boolean // 原価移し替えを利用できるかどうか
  corporate_master_access: boolean // 管理本部系マスタ管理を利用できるかどうか
  department_master_access: boolean // 部門系マスタ管理を利用できるかどうか
  budget_access: boolean // 予算書を利用できるかどうか
  construction_access: boolean // 工事台帳システムを利用できるかどうか
  storage_access: boolean // 電帳ストレージを利用できるかどうか
  system_admin_access: boolean // 管理者管理を利用できるかどうか
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 新規作成用のリクエスト型
export type CreateRoleRequest = {
  name: string // 権限名
  credit_debit_access: boolean // 入出金管理を利用できるかどうか
  report_access: boolean // 報告書作成を利用できるかどうか
  inventory_access: boolean // 在庫関連を利用できるかどうか
  edit_order_access: boolean // オーダーID登録・編集を利用できるかどうか
  transfer_order_access: boolean // 原価移し替えを利用できるかどうか
  corporate_master_access: boolean // 管理本部系マスタ管理を利用できるかどうか
  department_master_access: boolean // 部門系マスタ管理を利用できるかどうか
  budget_access: boolean // 予算書を利用できるかどうか
  construction_access: boolean // 工事台帳システムを利用できるかどうか
  storage_access: boolean // 電帳ストレージを利用できるかどうか
  system_admin_access: boolean // 管理者管理を利用できるかどうか
}

// 更新用のリクエスト型
export type UpdateRoleRequest = {
  name: string // 権限名
  credit_debit_access: boolean // 入出金管理を利用できるかどうか
  report_access: boolean // 報告書作成を利用できるかどうか
  inventory_access: boolean // 在庫関連を利用できるかどうか
  edit_order_access: boolean // オーダーID登録・編集を利用できるかどうか
  transfer_order_access: boolean // 原価移し替えを利用できるかどうか
  corporate_master_access: boolean // 管理本部系マスタ管理を利用できるかどうか
  department_master_access: boolean // 部門系マスタ管理を利用できるかどうか
  budget_access: boolean // 予算書を利用できるかどうか
  construction_access: boolean // 工事台帳システムを利用できるかどうか
  storage_access: boolean // 電帳ストレージを利用できるかどうか
  system_admin_access: boolean // 管理者管理を利用できるかどうか
}

// API共通レスポンス型
export type CommonSuccessResponse = Record<string, never>
