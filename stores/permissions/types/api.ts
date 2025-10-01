// 部門の型定義
export type DepartmentBasic = {
  id: number // 部門ID
  code: string // 部門コード
  name: string // 部門名
  abbreviation: string // 部門略称
}

// 権限の型定義（基本情報のみ）
type RoleBasic = {
  id: number // 権限ID
  name: string // 権限グループ名
}

// 権限の型定義（詳細権限情報を含む）- フロントエンド用キャメルケース
export type RoleCamelCase = {
  id: number // 権限ID
  name: string // 権限グループ名
  creditDebitAccess: boolean // 入出金管理を利用できるかどうか
  reportAccess: boolean // 報告書作成を利用できるかどうか
  inventoryAccess: boolean // 在庫関連を利用できるかどうか
  editOrderAccess: boolean // オーダーID登録・編集を利用できるかどうか
  transferOrderAccess: boolean // 原価移し替えを利用できるかどうか
  corporateMasterAccess: boolean // 管理本部系マスタ管理を利用できるかどうか
  departmentMasterAccess: boolean // 部門系マスタ管理を利用できるかどうか
  budgetAccess: boolean // 予算書を利用できるかどうか
  constructionAccess: boolean // 工事台帳システムを利用できるかどうか
  storageAccess: boolean // 電帳ストレージを利用できるかどうか
  systemAdminAccess: boolean // 管理者管理を利用できるかどうか
}

// 権限の型定義（詳細権限情報を含む）- API用スネークケース
export type PermissionsRole = {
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
}

// 従業員のAPIレスポンス型定義（Swagger仕様に基づく）
export type EmployeeApiResponse = {
  id: number // 従業員ID
  number: number // 従業員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  is_active: boolean // 有効フラグ
  departments: DepartmentBasic[] // 所属部門リスト
  role: RoleBasic // 権限情報（基本情報のみ）
  remarks: string // 備考
}

// 実際のAPIレスポンス型定義（詳細権限情報を含む）
export type EmployeeDetailApiResponse = {
  id: number // 従業員ID
  number: number // 従業員番号
  last_name: string // 姓
  first_name: string // 名
  email: string // メールアドレス
  departments: DepartmentBasic[] // 所属部門リスト
  is_active: boolean // アクティブ状態
  role: PermissionsRole // 権限情報（詳細）
  remarks: string | null // 備考
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 権限チェック用の型定義（キャメルケース）
export type PermissionKeys = keyof Pick<
  RoleCamelCase,
  | 'creditDebitAccess'
  | 'reportAccess'
  | 'inventoryAccess'
  | 'editOrderAccess'
  | 'transferOrderAccess'
  | 'corporateMasterAccess'
  | 'departmentMasterAccess'
  | 'budgetAccess'
  | 'constructionAccess'
  | 'storageAccess'
  | 'systemAdminAccess'
>
