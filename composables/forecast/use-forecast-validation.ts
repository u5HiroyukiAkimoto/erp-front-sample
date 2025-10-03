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

export const useForecastEditingPeriod = () => {
  const isTwoMonthsBefore = (recordingDate: string) => {
    if (!recordingDate) return false

    // recordingDateのYYYY-MM部分だけ取り出す
    const [yearStr, monthStr] = recordingDate.split('-')
    const recordYear = Number(yearStr)
    const recordMonth = Number(monthStr)

    // 現在の年月
    const now = new Date()
    const nowYear = now.getFullYear()
    const nowMonth = now.getMonth() + 1 // getMonthは0始まりなので+1

    // 差分を計算（年も考慮して月単位に直す）
    const nowYearMonth = nowYear * 12 + nowMonth
    const recordYearMonth = recordYear * 12 + recordMonth

    return nowYearMonth - recordYearMonth >= 2
  }

  return {
    isTwoMonthsBefore,
  }
}
