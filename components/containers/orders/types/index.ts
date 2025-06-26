export type OrderData = {
  id: number // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  siteCode: string // サイトコード
  supplierName: string // 取引先名
  projectName: string // プロジェクト名
  creditsCount: number // 入金件数
  debitsCount: number // 出金件数
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}

export type TableDisplayOrder = {
  id: number
  code: string
  name: string
  siteCode: string
  supplierName: string
  projectName: string
  creditsCount: string
  debitsCount: string
}
