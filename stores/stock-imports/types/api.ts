export type StockApiResponse = {
  id: string // 在庫出庫ID
  order: {
    id: string // 注文ID
    code: string // 注文コード
    name: string // 工事名
    site_id: string // サイトID
    employee_id: string // 作成者ID
    is_sb_related: boolean // SB関連フラグ
    order_status_id: string // オーダーステータスID
    project: {
      id: string // プロジェクトID
      name: string // プロジェクト名
      code: string // プロジェクトコード
      department: {
        id: string // 部門ID
        name: string // 部門名
        code: string // 部門コード
      }
    }
  }
  amount_pre_tax: number // 金額(税別)
  recording_date: string // 計上日（ISO8601形式）
  created_at: string // 在庫出庫作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

export type GetStocksParams = {
  'recording-start': string | Date // 計上日（開始日）
  'recording-end': string | Date // 計上日（終了日）
}

// 在庫出庫のCSVアップロードURLのリクエスト型
export type GetCsvUrlRequest = {
  file_name: string
}

// 在庫出庫のCSVアップロード結果のリクエスト型
export type ResultResponse = {
  job_id: string // ジョブID
  status: 'COMPLETED' | 'FAILED' | 'IN_PROGRESS' // ステータス
  error_detail: string | null // エラー詳細
  created_at: string // 在庫出庫作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}
