export type ProjectApiResponse = {
  id: string // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名
  department: {
    id: number // 部門ID
    code: number // 部門コード
    name: string // 部門名
  }
  target_gross_profit_rate: number // 目標粗利率
  target_ordinary_profit_rate: number // 目標経常利益率
  is_sb_related: boolean // SB関連工事可否フラグ
  created_at: string // 作成日時(ISO8601形式)
  updated_at: string // 更新日時(ISO8601形式)
}

// 作成・更新のリクエスト型
export type CreateProjectRequest = {
  code: string // プロジェクトコード
  name: string // プロジェクト名
  department_id: number // 部門ID
  target_gross_profit_rate: number // 目標粗利率
  target_ordinary_profit_rate: number // 目標経常利益率
  is_sb_related: boolean // SB関連工事可否フラグ
}

export type UpdateProjectRequest = {
  code: string // プロジェクトコード
  name: string // プロジェクト名
  department_id: number // 部門ID
  target_gross_profit_rate: number // 目標粗利率
  target_ordinary_profit_rate: number // 目標経常利益率
  is_sb_related: boolean // SB関連工事可否フラグ
}
