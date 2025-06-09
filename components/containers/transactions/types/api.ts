// エラー時レスポンス
export type ApiErrorResponse = {
  /** エラーコード (例: "5001") */
  meta: string
  /** エラーメッセージ (例: "事業所IDが必須です。") */
  message: string
}

// 成功時レスポンス
export type ApiSuccessResponse<T> = T

export type DebitRecord = ''

// エラー／成功どちらの形でも受け取れる汎用レスポンス型
export type ApiResponse<T> = ApiErrorResponse | ApiSuccessResponse<T>
