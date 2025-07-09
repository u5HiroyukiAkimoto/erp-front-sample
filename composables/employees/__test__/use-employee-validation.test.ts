import { describe, it, expect } from 'vitest'
import { useEmployeeValidation } from '../use-employee-validation'
import type { EmployeeEditData } from '@/components/containers/employees/edit/types'

describe('useEmployeeValidation', () => {
  const { validateEmployeeData } = useEmployeeValidation()

  const validEmployee: EmployeeEditData = {
    id: 1,
    number: 123,
    lastName: '山田',
    firstName: '太郎',
    email: 'yamada@example.com',
    isActive: true,
    departmentIds: [1, 2],
    roleId: 1,
  }

  it('有効な社員データの場合、バリデーションが成功する', () => {
    const result = validateEmployeeData(validEmployee)
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it('社員番号が未入力の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, number: null }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('社員番号は必須です')
  })

  it('社員番号が0以下の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, number: 0 }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('社員番号は必須です')
  })

  it('姓が未入力の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, lastName: '' }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('姓は必須です')
  })

  it('名が未入力の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, firstName: '' }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('名は必須です')
  })

  it('メールアドレスが未入力の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, email: '' }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('メールアドレスは必須です')
  })

  it('メールアドレスの形式が不正な場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, email: 'invalid-email' }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain(
      '正しいメールアドレスの形式で入力してください'
    )
  })

  it('所属部署が未選択の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, departmentIds: null }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('所属部署は必須です')
  })

  it('所属部署が空配列の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, departmentIds: [] }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('所属部署は必須です')
  })

  it('権限グループが未選択の場合、バリデーションが失敗する', () => {
    const employee = { ...validEmployee, roleId: null }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('権限グループは必須です')
  })

  it('複数のエラーがある場合、全てのエラーが返される', () => {
    const employee: EmployeeEditData = {
      id: 1,
      number: null,
      lastName: '',
      firstName: '',
      email: '',
      isActive: true,
      departmentIds: null,
      roleId: null,
    }
    const result = validateEmployeeData(employee)
    expect(result.isValid).toBe(false)
    expect(result.errors).toHaveLength(6)
    expect(result.errors).toContain('社員番号は必須です')
    expect(result.errors).toContain('姓は必須です')
    expect(result.errors).toContain('名は必須です')
    expect(result.errors).toContain('メールアドレスは必須です')
    expect(result.errors).toContain('所属部署は必須です')
    expect(result.errors).toContain('権限グループは必須です')
  })
})
