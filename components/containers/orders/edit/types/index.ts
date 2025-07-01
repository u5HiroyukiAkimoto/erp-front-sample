export type OrderData = {
  id: number | null // オーダーID
  code: string // オーダーコード(オーダー番号)
  department: string // 部門名
  name: string // オーダー名(工事名)
  siteId: number | null // サイトID
  siteCode: string // サイトコード
  projectId: number | null // プロジェクトID
  projectCode: string // プロジェクトコード
  projectName: string // プロジェクト名
  isSbRelated: boolean // SB関連フラグ
  constructionStatusId: number // 工事ステータス
  managerName: string // 担当者名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

type BaseAutoCompleteOption = {
  value: number
  title: string
}
export type ProjectOption = BaseAutoCompleteOption
export type SiteOption = BaseAutoCompleteOption
