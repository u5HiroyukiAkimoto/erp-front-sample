// 統合情報
export type CostData = {
  id: number // 原価予測ID
  departmentId: number // 部門ID
  recordingDate: string // 対象年月

  materialStartWip: number // 材料期首仕掛品
  materialCost: number // 材料当月投入額
  materialEndWip: number // 材料期末仕掛品
  materialCostSummary: number // 材料費合計

  outsourcingStartWip: number // 外注期首仕掛品
  outsourcingCost: number // 外注当月投入額
  outsourcingEndWip: number // 外注期末仕掛品
  outsourcingCostSummary: number // 外注費合計

  laborStartWip: number // 労務期首仕掛品
  laborCost: number // 労務当月投入額
  laborEndWip: number // 労務期末仕掛品
  laborCostSummary: number // 労務費合計

  expensesStartWip: number // 経費期首仕掛品
  expensesCost: number // 経費当月投入額
  expensesEndWip: number // 経費期末仕掛品
  expensesCostSummary: number // 経費合計

  totalStartWip: number // 合計期首仕掛品
  totalCost: number // 合計当月投入額
  totalEndWip: number // 合計期末仕掛品
  totalCostSummary: number // 合計費合計

  createdAt: string // 作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式）
}

// 原材料
export type MaterialData = {
  id: number // 原材料ID
  departmentId: number // 部門ID
  recordingDate: string // 対象年月

  startAmount: number // 月初材料棚卸高
  debitsAmount: number // オーダー紐づき材料仕入
  stockAmount: number // 材料仕入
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
  recordingDate: string // 対象年月

  debitsAmount: number // 今月支払外注費
  unpaidAmount: number // 未払外注費

  summaryAmount: number // 当月発生外注費

  createdAt: string // 作成日時（ISO8601形式）
  updatedAt: string // 更新日時（ISO8601形式
}

export type ForecastFormData = Omit<CostData, 'id' | 'createdAt' | 'updatedAt'>
