// 統合情報用 型
export type CostBreakdownItems = {
  material: number // 材料費
  outsourcing: number // 外注費
  labor: number // 労務費
  expense: number // 経費
  total: number // 合計
}

// 統合情報
export type ForecastApiResponse = {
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
