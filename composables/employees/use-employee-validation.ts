import type { EmployeeEditData } from '@/components/containers/employees/edit/types'

// 必須項目の定義
const REQUIRED_FIELDS: (keyof EmployeeEditData)[] = [
  'number',
  'lastName',
  'firstName',
  'email',
  'departmentIds',
  'roleId',
]

// ラベルの定義
const FIELD_LABELS: Record<string, string> = {
  number: '社員番号',
  lastName: '姓',
  firstName: '名',
  email: 'メールアドレス',
  departmentIds: '所属部署',
  roleId: '権限グループ',
}

export const useEmployeeValidation = () => {
  const validateEmployeeData = (employee: EmployeeEditData) => {
    const errors: string[] = []

    // 基本的な必須項目のバリデーション
    for (const field of REQUIRED_FIELDS) {
      const value = employee[field]
      if (
        value === '' ||
        value === null ||
        value === undefined ||
        (typeof value === 'number' && value <= 0) ||
        (Array.isArray(value) && value.length === 0)
      ) {
        errors.push(`${FIELD_LABELS[field] || field}は必須です`)
      }
    }

    // メールアドレスの形式チェック
    if (employee.email && employee.email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(employee.email)) {
        errors.push('正しいメールアドレスの形式で入力してください')
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateEmployeeData,
  }
}
