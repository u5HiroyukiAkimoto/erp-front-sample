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
