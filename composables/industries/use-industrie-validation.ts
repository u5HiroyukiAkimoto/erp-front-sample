import type { IndustryData } from '@/stores/industries/types'

export interface industryValidationResult {
  isValid: boolean
  errors: string[]
}

export const useIndustryValidation = () => {
  const validateIndustryData = (
    industry: IndustryData
  ): industryValidationResult => {
    const errors: string[] = []

    // 業種コード（必須）
    if (!industry.code || industry.code.trim() === '') {
      errors.push('業種コード')
    }

    // 業種名（必須）
    if (!industry.name || industry.name.trim() === '') {
      errors.push('業種名')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateIndustryData,
  }
}
