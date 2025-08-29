// 統合情報用 型
export type CostBreakdownItems = {
  material: number // 材料費
  outsourcing: number // 外注費
  labor: number // 労務費
  expense: number // 経費
  total: number // 合計
}

// 原価予測
export type CostApiResponse = {
  id: string // 原価予測ID
  department_id: string // 部門ID
  recording_date: string // 対象年月
  material_start_wip: string // 材料期首仕掛品
  material_cost: string // 材料当月投入額
  material_end_wip: string // 材料期末仕掛品
  material_cost_summary: string // 材料費合計
  outsourcing_start_wip: string // 外注期首仕掛品
  outsourcing_cost: string // 外注当月投入額
  outsourcing_end_wip: string // 外注期末仕掛品
  outsourcing_cost_summary: string // 外注費合計
  labor_start_wip: string // 労務期首仕掛品
  labor_cost: string // 労務当月投入額
  labor_end_wip: string // 労務期末仕掛品
  labor_cost_summary: string // 労務費合計
  expenses_start_wip: string // 経費期首仕掛品
  expenses_cost: string // 経費当月投入額
  expenses_end_wip: string // 経費期末仕掛品
  expenses_cost_summary: string // 経費合計
  total_start_wip: string // 合計期首仕掛品
  total_cost: string // 合計当月投入額
  total_end_wip: string // 合計期末仕掛品
  total_cost_summary: string // 合計費合計
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 原材料
export type MaterialApiResponse = {
  id: string // 原材料ID
  department_id: string // 部門ID
  recording_date: string // 対象年月
  start_amount: string // 月初材料棚卸高
  debits_amount: string // オーダー紐づき材料仕入
  stock_amount: string // 材料仕入
  unpaid_amount: string // 未払材料費
  end_amount: string // 月末材料棚卸高
  summary_amount: string // 当月発生材料費
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 外注費
export type OutsourcingApiResponse = {
  id: string // 外注費ID
  department_id: string // 部門ID
  recording_date: string // 対象年月
  debits_amount: string // 今月支払外注費
  unpaid_amount: string // 未払外注費
  summary_amount: string // 当月発生外注費
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式
}

// 作成・更新のリクエスト型 完全にdummyですapiに合わせてください
export type CreateForecastRequest = {
  beginning_wip: CostBreakdownItems // 月初仕掛工事高
  monthly_incurred: CostBreakdownItems // 当月発生額
  ending_wip: CostBreakdownItems // 月末仕掛工事高
  monthly_cost: CostBreakdownItems // 当月原価
  outsourcing: {
    // 外注費
    paidThis_month: number // 今月支払外注費
    unpaid: number // 未払外注費
    incurredThis_month: number // 当月発生外注費
  }
  material: {
    // 原材料
    beginning_inventory: number // 月初材料棚卸高
    purchased: number // 材料仕入
    purchasedFor_inventory: number // 在庫分材料購入分
    unpaid_outsourcing: number // 未払外注費（もし原材料に紐付くならここに）
    ending_inventory: number // 月末材料棚卸高
    incurred_outsourcing_this_month: number // 当月発生外注費
  }
}

export type UpdateForecastRequest = {
  beginning_wip: CostBreakdownItems // 月初仕掛工事高
  monthly_incurred: CostBreakdownItems // 当月発生額
  ending_wip: CostBreakdownItems // 月末仕掛工事高
  monthly_cost: CostBreakdownItems // 当月原価
  outsourcing: {
    // 外注費
    paidThis_month: number // 今月支払外注費
    unpaid: number // 未払外注費
    incurredThis_month: number // 当月発生外注費
  }
  material: {
    // 原材料
    beginning_inventory: number // 月初材料棚卸高
    purchased: number // 材料仕入
    purchasedFor_inventory: number // 在庫分材料購入分
    unpaid_outsourcing: number // 未払外注費（もし原材料に紐付くならここに）
    ending_inventory: number // 月末材料棚卸高
    incurred_outsourcing_this_month: number // 当月発生外注費
  }
}
