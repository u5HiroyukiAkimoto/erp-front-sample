export type OrderData = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  siteCode: string // サイトコード
  projectName: string // プロジェクト名
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type TableDisplayOrder = {
  id: number
  code: string
  siteCode: string
  projectName: string
  SupplierName: string
  name: string
  creditsCount: string
  debitsCount: string
}
