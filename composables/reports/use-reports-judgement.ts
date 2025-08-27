/**
 * 仕掛レコード判定系のユーティリティ
 * 詳細画面や一覧（選択可否）などで共通利用することを想定
 */

// 判定に必要な最小限のフィールドのみを型からPick
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'
export type ReportsLikeForJudgement = Pick<
  ConstructionFinancialData,
  | 'salesAmount'
  | 'outsourcingCost'
  | 'materialCost'
  | 'outsourcingCumulative'
  | 'materialCumulative'
  | 'profitMargin'
>

export const useReportsJudgement = () => {
  /**
   * 仕掛レコードの判定
   * 条件:
   * 1. 売上金額が0円
   * 2. 外注費 or 材料費の当月発生が0円ではない
   * 3. 当月発生が0円でも、外注費 or 材料費の累計が0円ではない
   * 4. 差益が0円
   *
   * 上記のうち、実質的な組み合わせは
   * (1) && ((2) || (3)) && (4)
   */
  const isWipReport = (r?: ReportsLikeForJudgement | null): boolean => {
    if (!r) return false
    const salesZero = (r.salesAmount ?? 0) === 0
    const hasMonthlyCost =
      (r.outsourcingCost ?? 0) !== 0 || (r.materialCost ?? 0) !== 0
    const hasCumulativeCost =
      (r.outsourcingCumulative ?? 0) !== 0 || (r.materialCumulative ?? 0) !== 0
    const profitZero = (r.profitMargin ?? 0) === 0

    return salesZero && (hasMonthlyCost || hasCumulativeCost) && profitZero
  }

  /**
   * テーブル選択可否用ヘルパー
   * 仕掛レコードは選択不可
   */
  const isReportSelectable = (r?: ReportsLikeForJudgement | null): boolean => {
    return !isWipReport(r)
  }

  return { isWipReport, isReportSelectable }
}
