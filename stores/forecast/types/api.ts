// 原価予測
export type CostApiResponse = {
  id: string // 原価予測ID
  department: {
    id: string // 部門ID
    name: string // 部門名
  }
  recording_date: string // 対象年月
  material_start_wip: number // 材料費：月初仕掛工事高
  material_cost: number // 材料費：当月発生額
  material_end_wip: number // 材料費：月末仕掛工事高
  material_cost_summary: number // 材料費：当月発生工事原価
  outsourcing_start_wip: number // 外注費：月初仕掛工事高
  outsourcing_cost: number // 外注費：当月発生額
  outsourcing_end_wip: number // 外注費：月末仕掛工事高
  outsourcing_cost_summary: number // 外注費：当月発生工事原価
  labor_start_wip: number // 労務費：月初仕掛工事高
  labor_cost: number // 労務費：当月発生額
  labor_end_wip: number // 労務費：月末仕掛工事高
  labor_cost_summary: number // 労務費：当月発生工事原価
  expenses_start_wip: number // 経費費：月初仕掛工事高
  expenses_cost: number // 経費費：当月発生額
  expenses_end_wip: number // 経費費：月末仕掛工事高
  expenses_cost_summary: number // 経費費：当月発生工事原価
  total_start_wip: number // 合計：月初仕掛工事高
  total_cost: number // 合計：当月発生額
  total_end_wip: number // 合計：月末仕掛工事高
  total_cost_summary: number // 合計：当月発生工事原価
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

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

// 外注費
export type OutsourcingApiResponse = {
  id: string // 外注費ID
  department: {
    id: string // 部門ID
    name: string // 部門名
  }
  recording_date: string // 対象年月
  debits_amount: number // 今月支払外注費
  unpaid_amount: number // 未払外注費
  summary_amount: number // 当月発生外注費
  created_at: string // 作成日時（ISO8601形式）
  updated_at: string // 更新日時（ISO8601形式）
}

// 作成・更新のリクエスト型のベース
export type CostRequestBase = {
  labor_cost: number // 労務費：当月発生額
  labor_end_wip: number // 労務費：月末仕掛工事高
  expenses_cost: number // 経費費：当月発生額
  expenses_end_wip: number // 経費費：月末仕掛工事高
}

export type MaterialRequestBase = {
  stock_amount: number // 材料仕入
  end_amount: number // 月末材料棚卸高
}

// 作成・更新のリクエスト型
export type UpdateCostRequest = CostRequestBase
export type UpdateMaterialRequest = MaterialRequestBase
