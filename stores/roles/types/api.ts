export type RolesApiResponse = {
  id: number // 権限ID
  name: string // 権限名
  finance_access: boolean // 経理システムを利用できるかどうか
  order_project_access: boolean // オーダー/プロジェクト管理を利用できるかどうか
  masters_access: boolean // マスタ管理を利用できるかどうか
  storage_access: boolean // 電帳ストレージを利用できるかどうか
  construction_access: boolean // 工事台帳システムを利用できるかどうか
  system_admin_access: boolean // 管理者管理を利用できるかどうか
  created_at: string // 作成日時
  updated_at: string // 更新日時
}
