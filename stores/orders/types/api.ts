// ── 失敗時のレスポンス ──
export type ApiErrorResponse = {
  /** エラーコード (例: "5001") */
  meta: string
  /** エラーメッセージ (例: "事業所IDが必須です。") */
  message: string
}

// ── 成功時のレスポンス ──
// T が何であれ、meta/message は絶対に含まれないと明示
export type ApiSuccessResponse<T> = T & {
  meta?: undefined
  message?: undefined
}

// ── 汎用レスポンス ──
export type ApiResponse<T> = ApiErrorResponse | ApiSuccessResponse<T>
  
export type OrderApiResponse = {
  id: string // オーダーID
  code: string // オーダーコード(オーダー番号)
  name: string // オーダー名(工事名)
  site_code: string // サイトコード
  project_name: string // プロジェクト名
  created_at: string // 作成日時
  updated_at: string // 更新日時
}
