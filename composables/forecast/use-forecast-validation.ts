import type { CostData } from '@/stores/forecast/types'

export interface forecastValidationResult {
  isValid: boolean
  errors: string[]
}

export const useForecastValidation = () => {
  const validateForecastData = (cost: CostData): forecastValidationResult => {
    const errors: string[] = []

    // 労務費：当月発生額（必須）
    if (!cost.laborCost || cost.laborCost < 0 || cost.laborCost === null) {
      errors.push('労務費：当月発生額')
    }

    // 労務費：月末仕掛工事高（必須）
    if (
      !cost.laborEndWip ||
      cost.laborEndWip < 0 ||
      cost.laborEndWip === null
    ) {
      errors.push('労務費：月末仕掛工事高')
    }

    // 経費費：当月発生額（必須）
    if (
      !cost.expensesCost ||
      cost.expensesCost < 0 ||
      cost.expensesCost === null
    ) {
      errors.push('経費費：当月発生額')
    }

    // 経費費：月末仕掛工事高（必須）
    if (
      !cost.expensesEndWip ||
      cost.expensesEndWip < 0 ||
      cost.expensesEndWip === null
    ) {
      errors.push('経費費：月末仕掛工事高')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateForecastData,
  }
}
