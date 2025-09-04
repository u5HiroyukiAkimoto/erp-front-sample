// 統合情報
export type CostData = {
  id: number // 原価予測ID
  departmentId: number // 部門ID
  departmentName: string // 部門名
  recordingDate: string // 対象年月

  materialStartWip: number // 材料費：月初仕掛工事高
  materialCost: number // 材料費：当月発生額
  materialEndWip: number // 材料費：月末仕掛工事高
  materialCostSummary: number // 材料費：当月発生工事原価

  outsourcingStartWip: number // 外注費：月初仕掛工事高
  outsourcingCost: number // 外注費：当月発生額
  outsourcingEndWip: number // 外注費：月末仕掛工事高
  outsourcingCostSummary: number // 外注費：当月発生工事原価

  laborStartWip: number // 労務費：月初仕掛工事高
  laborCost: number // 労務費：当月発生額
  laborEndWip: number // 労務費：月末仕掛工事高
  laborCostSummary: number // 労務費：当月発生工事原価

  expensesStartWip: number // 経費費：月初仕掛工事高
  expensesCost: number // 経費費：当月発生額
  expensesEndWip: number // 経費費：月末仕掛工事高
  expensesCostSummary: number // 経費費：当月発生工事原価

  totalStartWip: number // 合計：月初仕掛工事高
  totalCost: number // 合計：当月発生額
  totalEndWip: number // 合計：月末仕掛工事高
  totalCostSummary: number // 合計：当月発生工事原価

  createdAt: string // 作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式）
}

// 原材料
export type MaterialData = {
  id: number // 原材料ID
  departmentId: number // 部門ID
  departmentName: string // 部門名
  recordingDate: string // 対象年月

  startAmount: number // 月初材料棚卸高
  debitsAmount: number // オーダー紐づき材料仕入（材料仕入（現場））
  stockAmount: number // 材料仕入（材料仕入（在庫/バルク））
  unpaidAmount: number // 未払材料費
  endAmount: number // 月末材料棚卸高

  summaryAmount: number // 当月発生材料費

  createdAt: string // 作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式）
}

// 外注費
export type OutsourcingData = {
  id: number // 外注費ID
  departmentId: number // 部門ID
  departmentName: string // 部門名
  recordingDate: string // 対象年月

  debitsAmount: number // 今月支払外注費
  unpaidAmount: number // 未払外注費

  summaryAmount: number // 当月発生外注費

  createdAt: string // 作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式）
}

export type ForecastFormData = Omit<CostData, 'id' | 'createdAt' | 'updatedAt'>
