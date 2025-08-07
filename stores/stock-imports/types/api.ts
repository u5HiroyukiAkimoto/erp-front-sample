export type StockApiResponse = {
  id: string // 在庫出庫ID
  order_id: string // オーダーID
  amount_pre_tax: number // 金額(税別)
  recording_date: string // 計上日（ISO8601形式）
  employee_id: string // 作成者ID
  created_at: string // 在庫出庫作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

export type GetStocksParams = {
  'recording-start': string | Date // 計上日（開始日）
  'recording-end': string | Date // 計上日（終了日）
}

// 在庫出庫のCSVアップロードURLのリクエスト型
export type GetCsvUrlRequest = {
  url: string // アップロードURL
  jpb_id: string // ジョブID
}

// 在庫出庫のCSVアップロード結果のリクエスト型
export type GetCsvUploadResultRequest = {
  job_id: string // ジョブID
  status: string // ステータス
  error_detail: string | null // エラー詳細
  created_at: string // 在庫出庫作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}
