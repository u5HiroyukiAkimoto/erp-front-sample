// CSVアップロードURLのリクエスト型
export type GetCsvUrlRequest = {
  file_name: string
}

/**
 * CSVアップロードステータス
 * 'PENDING': ジョブの開始待ち
 * 'PROCESSING': ジョブ処理中
 * 'COMPLETED': ジョブ完了
 * 'FAILED': ジョブ失敗
 */
export type UploadStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' // CSVアップロードステータス

// CSVアップロード結果のリクエスト型
export type GetUploadStatusResponse = {
  job_id: string // ジョブID
  status: UploadStatus // ステータス
  error_detail: string | null // エラー詳細
  created_at: string // CSVアップロード作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}
