import type { reportOrderData } from '@/stores/reports/types/api'

// ── 完成未成getAPIレスポンス ──
export type ConstructionFinancialRecord = {
  id: number // レコードID
  order: reportOrderData // オーダー情報
  sales_amount: number // 売上金額
  outsourcing_cost: number // 外注費
  outsourcing_cumulative: number // 外注費累計
  outsourcing_unpaid: number // 外注費未払
  material_cost: number // 材料費
  material_cumulative: number // 材料費累計
  material_unpaid: number // 材料費未払
  recording_date: string // 計上日
  profit_margin: number // 差益
  is_done: boolean // 仕掛処理完了フラグ
  remarks: string // 備考
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

export type GetConstructionFinancialApiResponse = ConstructionFinancialRecord[]
export type ConstructionFinancialDetailApi = ConstructionFinancialRecord

export type PostFinanceCompleteParams = {
  finance_ids: number[]
}

export type DeleteFinanceParams = {
  finance_ids: number[]
}