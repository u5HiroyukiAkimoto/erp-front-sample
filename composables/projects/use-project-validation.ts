import type { ProjectData } from '@/stores/projects/types'

export interface ProjectValidationResult {
  isValid: boolean
  errors: string[]
}

export const useProjectValidation = () => {
  const validateProjectData = (
    project: ProjectData
  ): ProjectValidationResult => {
    const errors: string[] = []

    // プロジェクトコード（必須）
    if (!project.code || project.code.trim() === '') {
      errors.push('プロジェクトコード')
    }

    // プロジェクト名（必須）
    if (!project.name || project.name.trim() === '') {
      errors.push('プロジェクト名')
    }

    // 部門名/ID（必須）
    if (!project.department.code || project.department.code <= 0) {
      errors.push('部門名')
    }

    // 粗利益率（必須）
    if (!project.targetGrossProfitRate || project.targetGrossProfitRate <= 0) {
      errors.push('粗利益率')
    }

    // 営業利益率（必須）
    if (
      !project.targetOrdinaryProfitRate ||
      project.targetOrdinaryProfitRate <= 0
    ) {
      errors.push('営業利益率')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateProjectData,
  }
}
