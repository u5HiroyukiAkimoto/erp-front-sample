// 原材料
export type MaterialApiResponse = {
  id: string // 原材料ID
  department: {
    id: string // 部門ID
    name: string // 部門名
  }
  recording_date: string // 対象年月
  start_amount: number // 月初材料棚卸高
  debits_amount: number // オーダー紐づき材料仕入
  stock_amount: number // 材料仕入
  unpaid_amount: number // 未払材料費
  end_amount: number // 月末材料棚卸高
  summary_amount: number // 当月発生材料費
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 作成・更新のリクエスト型
export type UpdateMaterialRequest = {
  stock_amount: number // 材料仕入
  end_amount: number // 月末材料棚卸高
}
