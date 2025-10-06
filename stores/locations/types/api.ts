// 拠点一覧取得のAPIレスポンス型
export type LocationsApiResponse = {
  id: number // 拠点ID
  code: number // 拠点コード
  name: string // 拠点名
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 拠点詳細取得のAPIレスポンス型
export type LocationApiResponse = {
  id: number // 拠点ID
  code: number // 拠点コード
  name: string // 拠点名
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 拠点作成・更新のリクエスト型
export type CreateLocationRequest = {
  code: number // 拠点コード
  name: string // 拠点名
}

export type UpdateLocationRequest = {
  code: number // 拠点コード
  name: string // 拠点名
}
