import type { InspectionFormData } from '@/stores/reports/edit/inspection/types'

/**
 * 仕掛処理フォームのバリデーション用composable
 */
export const useInspectionValidation = () => {
  /**
   * 個別項目のバリデーションルール
   */
  const validationRules = {
    materialCost: (value: number | '') =>
      (typeof value === 'number' && !Number.isNaN(value) && value >= 0) ||
      '0以上の値を入力してください',
    outsourcingCost: (value: number | '') =>
      (typeof value === 'number' && !Number.isNaN(value) && value >= 0) ||
      '0以上の値を入力してください',
    materialCumulative: (value: number | '') =>
      (typeof value === 'number' && !Number.isNaN(value) && value >= 0) ||
      '0以上の値を入力してください',
    outsourcingCumulative: (value: number | '') =>
      (typeof value === 'number' && !Number.isNaN(value) && value >= 0) ||
      '0以上の値を入力してください',
  }

  /**
   * 仕掛処理フォームデータのバリデーション
   */
  const validateInspectionForm = (data: InspectionFormData) => {
    const errors: string[] = []

    // 材料費のバリデーション
    const materialCostResult = validationRules.materialCost(data.materialCost)
    if (materialCostResult !== true) {
      errors.push(`材料費: ${materialCostResult}`)
    }

    // 外注費のバリデーション
    const outsourcingCostResult = validationRules.outsourcingCost(
      data.outsourcingCost
    )
    if (outsourcingCostResult !== true) {
      errors.push(`外注費: ${outsourcingCostResult}`)
    }

    // 両方が0の場合の警告
    if (data.materialCost === 0 && data.outsourcingCost === 0) {
      errors.push(
        '材料費または外注費のいずれかは0より大きい値を入力してください'
      )
    }

    // 追加: 当月/累計を含む4項目全てが0の場合は登録不可
    if (
      (data.materialCost ?? 0) === 0 &&
      (data.materialCumulative ?? 0) === 0 &&
      (data.outsourcingCost ?? 0) === 0 &&
      (data.outsourcingCumulative ?? 0) === 0
    ) {
      errors.push('当月/累計の材料費・外注費が全て0のため、登録できません')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  /**
   * 数値フォーマット関数
   */
  const formatCurrency = (value: number): string => {
    return value.toLocaleString()
  }

  return {
    validationRules,
    validateInspectionForm,
    formatCurrency,
  }
}
