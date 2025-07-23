export type ProjectApiResponse = {
  id: string // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  department: {
    id: string // 部門ID
    code: string // 部門コード
    name: string // 部門名
  }
  target_gross_profit_rate: number // 目標粗利率
  target_ordinary_profit_rate: number // 目標経常利益率
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}
