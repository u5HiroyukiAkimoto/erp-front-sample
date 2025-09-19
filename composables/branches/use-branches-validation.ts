import type { BranchesData } from '@/stores/branches/types'

export interface branchValidationResult {
  isValid: boolean
  errors: string[]
}

export const useBranchValidation = () => {
  const validateBranchData = (branch: BranchesData): branchValidationResult => {
    const errors: string[] = []

    // 拠点コード（必須）
    if (!branch.code || branch.code.trim() === '') {
      errors.push('拠点コード')
    }

    // 拠点名（必須）
    if (!branch.name || branch.name.trim() === '') {
      errors.push('拠点名')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateBranchData,
  }
}
