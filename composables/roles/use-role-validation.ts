import type { RoleData } from '@/stores/roles/types'

// 必須項目の定義
const REQUIRED_FIELDS: (keyof RoleData)[] = ['name']

// ラベルの定義
const FIELD_LABELS: Record<string, string> = {
  name: 'グループ名称',
}

export const useRoleValidation = () => {
  const validateRoleData = (role: RoleData) => {
    const errors: string[] = []

    // 基本的な必須項目のバリデーション
    for (const field of REQUIRED_FIELDS) {
      const value = role[field]
      if (
        value === '' ||
        value === null ||
        value === undefined ||
        (typeof value === 'string' && value.trim() === '')
      ) {
        errors.push(FIELD_LABELS[field] || field)
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateRoleData,
  }
}
