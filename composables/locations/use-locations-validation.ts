import type { LocationData } from '@/stores/locations/types'

type ValidationResult = {
  isValid: boolean
  errors: string[]
}

export const useLocationValidation = () => {
  const validateLocationData = (location: LocationData): ValidationResult => {
    const errors: string[] = []

    // 拠点コードのバリデーション
    if (!location.code || location.code === 0) {
      errors.push('拠点コード')
    }

    // 拠点名のバリデーション
    if (!location.name || location.name.trim() === '') {
      errors.push('拠点名')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateLocationData,
  }
}
