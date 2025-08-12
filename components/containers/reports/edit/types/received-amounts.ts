/**
 * 受領済み金額の詳細内訳項目
 */
export type ReceivedAmountDetail = {
  id: string
  creditDate: string
  supplierName: string
  totalAmount: number
  advanceAmount: number // 着手金相当（初回入金の場合）
  wipReceivedWithTax: number // 未成受入相当額（税込）
  wipReceivedPreTax: number // 未成受入相当額（税別）
  isAdvancePayment: boolean // 着手金かどうか
}

/**
 * 受領済み金額のサマリー情報
 */
export type ReceivedAmountsSummary = {
  totalReceivedAmount: number // 総受領済み金額（着手金+未成受入相当額）
  advancePayment: number // 着手金（初回入金として扱う）
  wipReceivedAmount: number // 未成受入相当額の合計
  detailedBreakdown: ReceivedAmountDetail[] // 詳細内訳
}

/**
 * 受領済み金額コンポーネントのProps
 */
export type ReceivedAmountsProps = {
  loading?: boolean
}
