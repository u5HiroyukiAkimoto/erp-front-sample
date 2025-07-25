export type IndustryApiResponse = {
  id: string // 業種ID
  code: string // 業種コード
  name: string // 業種名
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 作成・更新のリクエスト型
export type CreateIndustryRequest = {
  code: string // 業種コード
  name: string // 業種名
}

export type UpdateIndustryRequest = {
  code: string // 業種コード
  name: string // 業種名
}
