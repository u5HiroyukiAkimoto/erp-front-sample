import type { DepartmentData } from '@/stores/departments/types'

export interface DepartmentValidationResult {
  isValid: boolean
  errors: string[]
}

export const useDepartmentValidation = () => {
  const validateDepartmentData = (
    department: DepartmentData
  ): DepartmentValidationResult => {
    const errors: string[] = []

    // 部門コード（必須、数値）
    if (!department.code || department.code <= 0) {
      errors.push('部門ID')
    }

    // 部門名（必須）
    if (!department.name || department.name.trim() === '') {
      errors.push('部門名')
    }

    // 部門略称（必須）
    if (!department.abbreviation || department.abbreviation.trim() === '') {
      errors.push('部門略称')
    }

    // 拠点ID（必須）
    if (!department.locationId || department.locationId <= 0) {
      errors.push('拠点名')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateDepartmentData,
  }
}
