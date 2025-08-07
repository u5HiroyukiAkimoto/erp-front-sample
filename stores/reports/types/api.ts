import type { Status } from '@/components/containers/reports/types/search'

// ── 完成未成getAPIレスポンス ──
export type GetReportsApiResponse = {
  id: number // 完成未成工事ID
  order_id: number // オーダーID
  sales_amount: number // 売上金額
  outsourcing_cost: number // 外注費 当月発生
  outsourcing_cumulative: number // 外注費 累計
  outsourcing_unpaid: number // 外注費 未払
  material_cost: number // 材料費 当月発生
  material_cumulative: number // 材料費 累計
  material_unpaid: number // 材料費 未払
  recording_date: string // 計上日
  profit_margin: number // 利益率
  is_done: boolean // 完了フラグ
  remarks: string // 備考
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

export type GetReportsParams = {
  'target-month': string | undefined
  code: string
  'site-id': string
  status: Status
}
