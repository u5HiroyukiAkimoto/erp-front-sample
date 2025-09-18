export type BranchesApiResponse = {
  id: string // 拠点ID
  code: string // 拠点コード
  name: string // 拠点名
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 作成・更新のリクエスト型
export type CreateBranchesRequest = {
  code: string // 拠点コード
  name: string // 拠点名
}

export type UpdateBranchesRequest = {
  code: string // 拠点コード
  name: string // 拠点名
}
