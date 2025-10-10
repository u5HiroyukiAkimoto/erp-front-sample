export type OrderData = {
  id: number | null // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  siteId: string // サイトID
  projectId: number | null // プロジェクトID
  projectCode: string // プロジェクトコード
  projectName: string // プロジェクト名
  isSbRelated: boolean // SB関連フラグ
  constructionStatusId: number // 工事ステータス
  employeeId: number | null // 担当者ID
  managerName: string // 担当者名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
  acceptancePlannedMonth?: string // 検収予定月
  isInventory: boolean // 在庫用フラグ
}

type BaseAutoCompleteOption = {
  value: number
  title: string
}
export type ProjectOption = BaseAutoCompleteOption
export type EmployeeOption = BaseAutoCompleteOption
