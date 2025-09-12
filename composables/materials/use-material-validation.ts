import type { MaterialData } from '@/stores/materials/types'

export interface materialValidationResult {
  isValid: boolean
  errors: string[]
}

export const useMaterialValidation = () => {
  const validateMaterialData = (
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

  return {
    validateMaterialData,
  }
}
