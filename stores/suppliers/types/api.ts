export type SupplierApiResponse = {
  id: number // id
  code: string // 取引先コード
  name: string // 取引先名
  qualified_business_number: string // 事業者番号
  cost_type: string // 費用種別
  monthly_debit_day: number // 月次引落日
  created_at: string // 作成日時
  updated_at: string // 更新日時
}
