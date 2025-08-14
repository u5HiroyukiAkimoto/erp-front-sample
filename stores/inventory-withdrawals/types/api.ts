/**
 * カテゴリーID（科目ID）
 * 1: 未完成工事受入金
 * 2: 完成工事高
 * 3: 外注
 * 4: 材料
 * 5: 立替
 */
export type InventoryCategory = 1 | 2 | 3 | 4 | 5 // カテゴリーID（科目ID）

/**
 * CSVアップロードステータス
 * 'PENDING': ジョブの開始待ち
 * 'PROCESSING': ジョブ処理中
 * 'COMPLETED': ジョブ完了
 * 'FAILED': ジョブ失敗
 */
export type UploadStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' // CSVアップロードステータス

export type InventoryApiResponse = {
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
        abbreviation: string // 部門略称
      }
    }
  }
  category_id: InventoryCategory // カテゴリーID（科目ID）
  last_name: string // 作成者姓
  first_name: string // 作成者名
  amount_pre_tax: number // 金額(税別)
  recording_date: string // 計上日（ISO8601形式）
  remarks: string // 備考
  created_at: string // 在庫出庫作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

export type GetInventoriesParams = {
  'recording-start': string | Date // 計上日（開始日）
  'recording-end': string | Date // 計上日（終了日）
}

// 在庫出庫のCSVアップロードURLのリクエスト型
export type GetCsvUrlRequest = {
  file_name: string
}

// 在庫出庫のCSVアップロード結果のリクエスト型
export type GetUploadStatusResponse = {
  job_id: string // ジョブID
  status: UploadStatus // ステータス
  error_detail: string | null // エラー詳細
  created_at: string // 在庫出庫作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}
