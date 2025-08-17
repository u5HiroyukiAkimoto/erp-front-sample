import type {
  InventoryCategory,
  UploadStatus,
} from '~/stores/inventory-withdrawals/types/api'

export type InventoryData = {
  id: number // 在庫ID
  orderId: string // オーダー（注文）ID
  orderCode: string // 注文コード
  orderName: string // 工事名
  siteId: string // サイトID
  employeeId: string // 作成者ID
  isSbRelated: boolean // SB関連フラグ
  orderStatusId: string // オーダーステータスiD
  projectId: string // プロジェクトID
  projectName: string // プロジェクト名
  projectCode: string // プロジェクトコード
  departmentId: string // 部門ID
  departmentName: string // 部門名（部署）
  departmentCode: string // 部門コード
  departmentAbbreviation: string // 部門略称
  amountPreTax: number // 出庫金額
  recordingDate: string // 計上日
  categoryId: InventoryCategory // カテゴリーID（科目ID）
  lastName: string // 作成者姓
  firstName: string // 作成者名
  remarks: string // 備考
  createdAt: string // 在庫出庫作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式）
}

export type InventoryFormData = {
  fileName: string
}

export type GetUploadUrlResponse = {
  url: string
  jobId: string
}

export type GetUploadStatus = {
  jobId: string // ジョブID
  status: UploadStatus // ステータス
  errorDetail: string // エラー詳細
  createdAt: string // 作成日時
  updatedAt: string // 更新日時
}
