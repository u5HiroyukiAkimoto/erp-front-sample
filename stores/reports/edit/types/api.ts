// ── 完成未成getAPIレスポンス ──
export type GetReportApiResponse = {
  id: string // レポートID
  department_id: number // 部門 ID
  department_code: string // 部門コード
  department_name: string // 部門名
  project_id: number // プロジェクト ID
  project_name: string // プロジェクト名
  project_code: string // プロジェクトコード
  order_id: number // オーダーID
  order_code: string // オーダーコード
  order_name: string // 工事名
  sales_amount: number // 売上金額
  subcontracting_cost_monthly: number // 外注費 当月発生
  subcontracting_cost_cumulative: number // 外注費 累計
  subcontracting_cost_unpaid: number // 外注費 未払
  material_cost_monthly: number // 材料費 当月発生
  material_cost_cumulative: number // 材料費 累計
  material_cost_unpaid: number // 材料費 未払
  profit_margin: number // 差益
  recording_date: string // 計上日
  remarks: string // 備考
  created_at: string // 作成日時
  updated_at: string // 更新日時
  deleted_at: string | null // 削除日時
}
