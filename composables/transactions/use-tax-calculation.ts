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
   * @param totalAmount 税込金額
   * @param taxRate 税率
   * @returns { cost: 税抜金額, tax: 税額 }
   */
  const calculateQualifiedTax = (totalAmount: number, taxRate: number) => {
    const cost = totalAmount / (1 + taxRate)
    const tax = totalAmount - cost

    return {
      cost: Number(cost.toFixed(4)),
      tax: Number(tax.toFixed(4)),
    }
  }

  /**
   * 非適格事業者の原価計算（過渡期対応）
   * 1. base = T ÷ (1 + r)
   * 2. dispTax = T - base
   * 3. actualTax = dispTax × p
   * 4. cost = T - actualTax
   * @param totalAmount 税込金額
   * @param taxRate 税率
   * @param periodRatio 過渡期比率 (0.8 or 0.5)
   * @returns { cost: 税抜金額, tax: 税額, dispTax: 表示税額, actualTax: 実際税額 }
   */
  const calculateNonQualifiedTax = (
    totalAmount: number,
    taxRate: number,
    periodRatio: number = 0.8
  ) => {
    const base = totalAmount / (1 + taxRate)
    const dispTax = totalAmount - base
    const actualTax = dispTax * periodRatio
    const cost = totalAmount - actualTax

    return {
      cost: Number(cost.toFixed(4)),
      tax: Number(actualTax.toFixed(4)),
      dispTax: Number(dispTax.toFixed(4)),
      actualTax: Number(actualTax.toFixed(4)),
    }
  }

  /**
   * 税込金額から税抜金額を計算（適格・非適格対応）
   * @param totalAmount 税込金額
   * @param taxRate 税率文字列
   * @param hasQualifiedBusinessNumber 適格事業者番号の有無
   * @param periodRatio 非適格事業者の過渡期比率 (デフォルト: 0.8)
   * @returns 計算結果
   */
  const calculateTaxFromTotal = (
    totalAmount: number,
    taxRate: TaxRate | null,
    hasQualifiedBusinessNumber: boolean,
    periodRatio: number = 0.8
  ) => {
    // 非課税の場合
    if (!taxRate || taxRate === 'NON_TAXABLE_0') {
      return {
        preTaxAmount: Number(totalAmount),
        taxAmount: 0,
        isNonTaxable: true,
      }
    }

    const rate = getTaxRateValue(taxRate)

    // 適格事業者の場合
    if (hasQualifiedBusinessNumber) {
      const result = calculateQualifiedTax(totalAmount, rate)
      return {
        preTaxAmount: result.cost,
        taxAmount: result.tax,
        isNonTaxable: false,
        isQualified: true,
      }
    }

    // 非適格事業者の場合
    const result = calculateNonQualifiedTax(totalAmount, rate, periodRatio)
    return {
      preTaxAmount: result.cost,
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
