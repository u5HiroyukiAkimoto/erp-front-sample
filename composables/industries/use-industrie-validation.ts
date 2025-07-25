import type { IndustrieData } from '@/stores/industries/types'

export interface IndustrieValidationResult {
  isValid: boolean
  errors: string[]
}

export const useIndustrieValidation = () => {
  const validateIndustrieData = (
    industrie: IndustrieData
  ): IndustrieValidationResult => {
    const errors: string[] = []

    // 業種コード（必須）
    if (!industrie.code || industrie.code.trim() === '') {
      errors.push('業種コード')
    }

    // 業種名（必須）
    if (!industrie.name || industrie.name.trim() === '') {
      errors.push('業種名')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateIndustrieData,
  }
}
