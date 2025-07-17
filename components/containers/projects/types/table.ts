export type ProjectsTableItem = {
  id: number // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  grossProfitMargin: number // 粗利益率
  operatingProfitMargin: number // 営業利益率
  created_at: string // 作成日時
  updated_at: string // 更新日時
}
