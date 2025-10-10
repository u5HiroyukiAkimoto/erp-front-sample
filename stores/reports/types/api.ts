import type { SearchConditions } from '@/components/containers/reports/types/search'

// ── 完成未成getAPIレスポンス ──
export type GetReportsApiResponse = {
  id: number // 完成未成工事ID
  order: reportOrderData // オーダー情報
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
  expected_acceptance_date: string // 検収予定月
  created_at: string // 作成日時
  updated_at: string // 更新日時
}

export type reportOrderData = {
  code: string
  employee_id: number
  id: number
  is_sb_related: boolean
  name: string
  order_status_id: number
  project_id: number
  project: {
    id: number
    code: string
    name: string
  }
  site_id: string
  expected_acceptance_date: string | null
}

export type FieldMappingType = Record<
  keyof SearchConditions,
  keyof GetReportsParams
>

export type GetReportsParams = {
  'recording-date'?: string | undefined
  'order-code'?: string
  'site-id'?: string
  'is-done'?: boolean | null
  // 検収予定日 範囲（YYYY-MM-DD形式）
  'scheduled-inspection-start'?: string
  'scheduled-inspection-end'?: string
}

export type PostFinanceCompletionParams = {
  finance_ids: number[]
}

export type DeleteFinanceCompletionParams = {
  finance_ids: number[]
}
