// 拠点情報の型
export type LocationInfo = {
  id: number // 拠点ID
  code: number // 拠点コード
  name: string // 拠点名
}

// 部門一覧取得のAPIレスポンス型
export type DepartmentsApiResponse = {
  id: string // 部門ID(一覧取得時はstring)
  code: number // 部門コード
  name: string // 部門名
  abbreviation: string // 部門略称
  location: LocationInfo // 拠点情報
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 部門詳細取得のAPIレスポンス型
export type DepartmentApiResponse = {
  id: number // 部門ID(詳細取得時はnumber)
  code: number // 部門コード
  name: string // 部門名
  abbreviation: string // 部門略称
  location: LocationInfo // 拠点情報
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

// 部門作成・更新のリクエスト型
export type CreateDepartmentRequest = {
  code: number // 部門コード
  name: string // 部門名
  abbreviation: string // 部門略称
  location_id: number // 拠点ID（必須）
}

export type UpdateDepartmentRequest = {
  code: number // 部門コード
  name: string // 部門名
  abbreviation: string // 部門略称
  location_id: number // 拠点ID（必須）
}
