// 原価予測
export type CostApiResponse = {
  id: string // 原価予測ID
  department_id: string // 部門ID
  recording_date: string // 対象年月
  material_start_wip: number // 材料期首仕掛品
  material_cost: number // 材料当月投入額
  material_end_wip: number // 材料期末仕掛品
  material_cost_summary: number // 材料費合計
  outsourcing_start_wip: number // 外注期首仕掛品
  outsourcing_cost: number // 外注当月投入額
  outsourcing_end_wip: number // 外注期末仕掛品
  outsourcing_cost_summary: number // 外注費合計
  labor_start_wip: number // 労務期首仕掛品
  labor_cost: number // 労務当月投入額
  labor_end_wip: number // 労務期末仕掛品
  labor_cost_summary: number // 労務費合計
  expenses_start_wip: number // 経費期首仕掛品
  expenses_cost: number // 経費当月投入額
  expenses_end_wip: number // 経費期末仕掛品
  expenses_cost_summary: number // 経費合計
  total_start_wip: number // 合計期首仕掛品
  total_cost: number // 合計当月投入額
  total_end_wip: number // 合計期末仕掛品
  total_cost_summary: number // 合計費合計
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 原材料
export type MaterialApiResponse = {
  id: string // 原材料ID
  department_id: string // 部門ID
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

// 外注費
export type OutsourcingApiResponse = {
  id: string // 外注費ID
  department_id: string // 部門ID
  recording_date: string // 対象年月
  debits_amount: number // 今月支払外注費
  unpaid_amount: number // 未払外注費
  summary_amount: number // 当月発生外注費
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式
}

// 作成・更新のリクエスト型のベース
export type CostRequestBase = {
  labor_cost: number // 労務当月投入額
  labor_end_wip: number // 労務期末仕掛品
  expenses_cost: number // 経費当月投入額
  expenses_end_wip: number // 経費期末仕掛品
}

export type MaterialRequestBase = {
  stock_amount: number // 材料仕入
  end_amount: number // 月末材料棚卸高
}

// 作成・更新のリクエスト型
export type UpdateCostRequest = CostRequestBase
export type UpdateMaterialRequest = MaterialRequestBase
