type Site = {
  id: number // サイトID
  code: string // サイトコード
}

type Project = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
}

export type OrderData = {
  id: number | null // オーダーID
  code: string // オーダーコード(オーダー番号)
  department: string // 部門名
  name: string // オーダー名(工事名)
  site: Site // サイトコード
  project: Project // プロジェクト名
  isSbRelated: boolean // SB関連フラグ
  constructionStatus: string // 工事ステータス
  managerName: string // 担当者名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

type BaseAutoCompleteOption = {
  value: number | string
  title: string
}
export type ProjectOption = BaseAutoCompleteOption
