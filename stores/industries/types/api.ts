export type IndustrieApiResponse = {
  id: string // プロジェクトID
  code: string // プロジェクトコード
  name: string // プロジェクト名

  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 作成・更新のリクエスト型
export type CreateIndustrieRequest = {
  code: string // プロジェクトコード
  name: string // プロジェクト名
}

export type UpdateIndustrieRequest = {
  code: string // プロジェクトコード
  name: string // プロジェクト名
}
