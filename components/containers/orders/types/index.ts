export type OrderData = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  siteId: string // サイトID
  projectName: string // プロジェクト名
  supplierName: string // 取引先名
  creditsCount: number | null // 入金件数
  debitsCount: number | null // 出金件数
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type TableDisplayOrder = {
  id: number
  code: string
  name: string
  projectId?: string
  projectName: string
  creditsCount: number | null
  debitsCount: number | null
}
