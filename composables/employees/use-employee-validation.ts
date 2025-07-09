import type { EmployeeEditData } from '@/components/containers/employees/edit/types'

export const useEmployeeValidation = () => {
  const validateEmployeeData = (employee: EmployeeEditData) => {
    const errors: string[] = []

    // 社員番号のバリデーション
    if (!employee.number || employee.number <= 0) {
      errors.push('社員番号は必須です')
    }

    // 姓のバリデーション
    if (!employee.lastName || employee.lastName.trim() === '') {
      errors.push('姓は必須です')
    }

    // 名のバリデーション
    if (!employee.firstName || employee.firstName.trim() === '') {
      errors.push('名は必須です')
    }

    // メールアドレスのバリデーション
    if (!employee.email || employee.email.trim() === '') {
      errors.push('メールアドレスは必須です')
    } else {
      // メールアドレスの形式チェック
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(employee.email)) {
        errors.push('正しいメールアドレスの形式で入力してください')
      }
    }

    // 所属部署のバリデーション
    if (!employee.departmentIds || employee.departmentIds.length === 0) {
      errors.push('所属部署は必須です')
    }

    // 権限グループのバリデーション
    if (!employee.roleId) {
      errors.push('権限グループは必須です')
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
