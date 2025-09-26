import type { MaterialData } from '@/stores/materials/types'

export interface materialValidationResult {
  isValid: boolean
  errors: string[]
}

export const useMaterialValidation = () => {
  const validateRequiredData = (
    material: MaterialData
  ): materialValidationResult => {
    const errors: string[] = []

    // 材料仕入（材料仕入（在庫/バルク））（必須）
    if (
      !material.stockAmount ||
      material.stockAmount < 0 ||
      material.stockAmount === null
    ) {
      errors.push('材料仕入（在庫/バルク）')
    }

    // 月末材料棚卸高（必須）
    if (
      !material.endAmount ||
      material.endAmount < 0 ||
      material.endAmount === null
    ) {
      errors.push('月末材料棚卸高')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  const validateAmountConsistency = (
    material: MaterialData
  ): materialValidationResult => {
    const errors: string[] = []

    const totalVal =
      material.startAmount +
      material.debitsAmount +
      material.stockAmount +
      material.unpaidAmount

    if (totalVal < material.endAmount) {
      errors.push(
        '月末材料棚卸高の値を見直してください。当月発生 材料費が不正な値となります。'
      )
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateRequiredData,
    validateAmountConsistency,
  }
}
