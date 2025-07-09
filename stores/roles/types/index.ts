export type RoleData = {
  id: number; // プロジェクトID
  name: string; // プロジェクト名
  financeAccess: boolean; // 経理システムを利用できるかどうか
  orderProjectAccess: boolean; // オーダー/プロジェクト管理を利用できるかどうか
  mastersAccess: boolean; // マスタ管理を利用できるかどうか
  storageAccess: boolean; // 電帳ストレージを利用できるかどうか
  constructionAccess: boolean; // 工事台帳システムを利用できるかどうか
  systemAdminAccess: boolean; // 管理者管理を利用できるかどうか
  createdAt: string; // 作成日時
  updatedAt: string; // 更新日時
}
