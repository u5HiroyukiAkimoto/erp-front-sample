import type { CostBreakdownItems } from '@/stores/forecast/types/api'

// 連絡表
export type ForecastData = {
  beginningWip: CostBreakdownItems // 月初仕掛工事高
  monthlyIncurred: CostBreakdownItems // 当月発生額
  endingWip: CostBreakdownItems // 月末仕掛工事高
  monthlyCost: CostBreakdownItems // 当月原価
  outsourcing: {
    // 外注費
    paidThisMonth: number // 今月支払外注費
    unpaid: number // 未払外注費
    incurredThisMonth: number // 当月発生外注費
  }
  material: {
    // 原材料
    beginningInventory: number // 月初材料棚卸高
    purchased: number // 材料仕入
    purchasedForInventory: number // 在庫分材料購入分
    unpaidOutsourcing: number // 未払外注費（もし原材料に紐付くならここに）
    endingInventory: number // 月末材料棚卸高
    incurredOutsourcingThisMonth: number // 当月発生外注費
  }
}

export type ForecastFormData = Omit<
  ForecastData,
  'id' | 'createdAt' | 'updatedAt'
>
