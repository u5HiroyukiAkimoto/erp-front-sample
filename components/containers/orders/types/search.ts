export type SearchOrders = {
  departmentId: string | null // 部門ID
  projectName: string // プロジェクト名
  siteCode: string // サイトコード
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  constructionStatus: string // 工事ステータス
  managerName: string // 担当者名
}
export type DepartmentOption = {
  value: number
  title: string
}
