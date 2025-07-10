export type RoleData = {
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
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

// 新規作成・更新用のフォームデータ型（idとタイムスタンプを除く）
export type RoleFormData = Omit<RoleData, 'id' | 'createdAt' | 'updatedAt'>

// 部分更新用の型（全フィールドをオプショナルにする）
export type PartialRoleFormData = Partial<RoleFormData>
