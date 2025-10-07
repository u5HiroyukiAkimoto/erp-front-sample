import type { TaxRate } from '@/stores/transactions/types/api'

/**
 * 税率計算のユーティリティcomposable
 */
export const useTaxCalculation = () => {
  /**
   * 税率を数値に変換
   * @param taxRate 税率文字列
   * @returns 税率の数値 (例: 0.1 for 10%)
   */
  const getTaxRateValue = (taxRate: TaxRate | null): number => {
    switch (taxRate) {
      case 'STANDARD_10':
        return 0.1
      case 'REDUCED_8':
        return 0.08
      case 'STANDARD_8':
        return 0.08
      default:
        return 0
    }
  }

  /**
   * 適格事業者の原価計算
   * cost = T ÷ (1 + r)
   * tax = T - cost
   * @param cost 税抜金額
   * @param taxRate 税率
   * @returns { totalAmount: 税込金額, tax: 税額 }
   */
  const calculateQualifiedTax = (cost: number, taxRate: number) => {
    const totalAmount = cost * (1 + taxRate)
    const tax = totalAmount - cost

    return {
      totalAmount: Number(totalAmount.toFixed(4)),
      tax: Number(tax.toFixed(4)),
    }
  }

  /**
   * 非適格事業者の原価計算（過渡期対応）
   * 1. totalCost = T ÷ (1 + r)
   * 2. dispTax = totalCost - cost
   * 3. actualTax = dispTax × p
   * 4. cost = T - actualTax
   * @param cost 税込金額
   * @param taxRate 税率
   * @param periodRatio 過渡期比率 (0.8 or 0.5)
   * @returns { totalAmount: 税込金額, tax: 税額, dispTax: 表示税額, actualTax: 実際税額 }
   */
  const calculateNonQualifiedTax = (
    preTaxAmount: number | string,
    taxRate: number,
    periodRatio: number = 0.8
  ) => {
    const cost = Number(preTaxAmount)

    const totalCost = cost * (1 + taxRate)
    const dispTax = totalCost - cost
    const actualTax = dispTax * periodRatio
    const totalAmount = cost + actualTax

    return {
      totalAmount: Number(totalAmount.toFixed(4)),
      tax: Number(actualTax.toFixed(4)),
      dispTax: Number(dispTax.toFixed(4)),
      actualTax: Number(actualTax.toFixed(4)),
    }
  }

  /**
   * 税抜金額から税込金額を計算（適格・非適格対応）
   * @param cost 税抜金額
   * @param taxRate 税率文字列
   * @param hasQualifiedBusinessNumber 適格事業者番号の有無
   * @param periodRatio 非適格事業者の過渡期比率 (デフォルト: 0.8)
   * @returns 計算結果
   */
  const calculateTaxFromTotal = (
    preTaxAmount: number,
    taxRate: TaxRate | null,
    hasQualifiedBusinessNumber: boolean,
    periodRatio: number = 0.8
  ) => {
    const cost = Number(preTaxAmount)

    // 非課税の場合
    if (!taxRate || taxRate === 'NON_TAXABLE_0') {
      return {
        withTaxAmount: Number(cost),
        taxAmount: 0,
        isNonTaxable: true,
      }
    }

    const rate = getTaxRateValue(taxRate)

    // 適格事業者の場合
    if (hasQualifiedBusinessNumber) {
      const result = calculateQualifiedTax(cost, rate)
      return {
        withTaxAmount: result.totalAmount,
        taxAmount: result.tax,
        isNonTaxable: false,
        isQualified: true,
      }
    }

    // 非適格事業者の場合
    const result = calculateNonQualifiedTax(cost, rate, periodRatio)
    return {
      withTaxAmount: result.totalAmount,
      taxAmount: result.tax,
      dispTaxAmount: result.dispTax,
      actualTaxAmount: result.actualTax,
      isNonTaxable: false,
      isQualified: false,
    }
  }

  return {
    getTaxRateValue,
    calculateQualifiedTax,
    calculateNonQualifiedTax,
    calculateTaxFromTotal,
  }
}
