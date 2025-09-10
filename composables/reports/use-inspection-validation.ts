import type { InspectionFormData } from '@/stores/reports/edit/inspection/types'

/**
 * 仕掛処理フォームのバリデーション用composable
 */
export const useInspectionValidation = () => {
  /**
   * factory: currentValues と itemsRef を与えて validationRules を作る
   */
  const makeValidationRules = (
    currentValues?: InspectionFormData | null,
    itemsObj?: InspectionFormData | null
  ) => {
    const items = (itemsObj as InspectionFormData) || {}

    const validationRules = {
      materialCost: (value: number | '') => {
        const baseCheck =
          typeof value === 'number' && !Number.isNaN(value) && value >= 0
        if (!baseCheck) return '0以上の値を入力してください'

        if (
          currentValues &&
          typeof currentValues.materialCost === 'number' &&
          value > currentValues.materialCost
        ) {
          return `現在の材料費を超えることはできません（最大 ${formatCurrency(
            currentValues.materialCost
          )}円）`
        }

        if (
          typeof items.materialCumulative === 'number' &&
          value > items.materialCumulative
        ) {
          return '当月の材料費は累計を超えることはできません'
        }

        return true
      },

      outsourcingCost: (value: number | '') => {
        const baseCheck =
          typeof value === 'number' && !Number.isNaN(value) && value >= 0
        if (!baseCheck) return '0以上の値を入力してください'

        if (
          currentValues &&
          typeof currentValues.outsourcingCost === 'number' &&
          value > currentValues.outsourcingCost
        ) {
          return `現在の外注費を超えることはできません（最大 ${formatCurrency(
            currentValues.outsourcingCost
          )}円）`
        }

        if (
          typeof items.outsourcingCumulative === 'number' &&
          value > items.outsourcingCumulative
        ) {
          return '当月の外注費は累計を超えることはできません'
        }

        return true
      },

      materialCumulative: (value: number | '') => {
        const baseCheck =
          typeof value === 'number' && !Number.isNaN(value) && value >= 0
        if (!baseCheck) return '0以上の値を入力してください'

        if (
          typeof items.materialCost === 'number' &&
          value < items.materialCost
        ) {
          return '累計は当月を含むため、当月の金額を下回ることはできません'
        }

        if (
          currentValues &&
          typeof currentValues.materialCumulative === 'number' &&
          value > currentValues.materialCumulative
        ) {
          return `現在の材料費累計を超えることはできません（最大 ${formatCurrency(
            currentValues.materialCumulative
          )}円）`
        }

        return true
      },

      outsourcingCumulative: (value: number | '') => {
        const baseCheck =
          typeof value === 'number' && !Number.isNaN(value) && value >= 0
        if (!baseCheck) return '0以上の値を入力してください'

        if (
          typeof items.outsourcingCost === 'number' &&
          value < items.outsourcingCost
        ) {
          return '累計は当月を含むため、当月の金額を下回ることはできません'
        }

        if (
          currentValues &&
          typeof currentValues.outsourcingCumulative === 'number' &&
          value > currentValues.outsourcingCumulative
        ) {
          return `現在の外注費累計を超えることはできません（最大 ${formatCurrency(
            currentValues.outsourcingCumulative
          )}円）`
        }

        return true
      },
    }

    return validationRules
  }

  /**
   * 仕掛処理フォームデータのバリデーション
   */

  const validateInspectionForm = (data: InspectionFormData) => {
    const errors: string[] = []
    // make validationRules with itemsObj = data so validators can compare
    // 当月 and 累計 関係のチェックができるようにする
    const validationRules = makeValidationRules(null, data)

    // 材料費のバリデーション (当月)
    const materialCostResult = validationRules.materialCost(data.materialCost)
    if (materialCostResult !== true) {
      errors.push(`材料費: ${materialCostResult}`)
    }

    // 外注費のバリデーション (当月)
    const outsourcingCostResult = validationRules.outsourcingCost(
      data.outsourcingCost
    )
    if (outsourcingCostResult !== true) {
      errors.push(`外注費: ${outsourcingCostResult}`)
    }

    // 累計のバリデーション（個別チェックを追加）
    const materialCumulativeResult = validationRules.materialCumulative(
      data.materialCumulative
    )
    if (materialCumulativeResult !== true) {
      errors.push(`材料費累計: ${materialCumulativeResult}`)
    }

    const outsourcingCumulativeResult = validationRules.outsourcingCumulative(
      data.outsourcingCumulative
    )
    if (outsourcingCumulativeResult !== true) {
      errors.push(`外注費累計: ${outsourcingCumulativeResult}`)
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
    makeValidationRules,
    validateInspectionForm,
    formatCurrency,
  }
}
