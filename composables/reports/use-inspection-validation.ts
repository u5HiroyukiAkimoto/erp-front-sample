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
