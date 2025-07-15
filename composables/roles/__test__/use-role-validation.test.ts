import { describe, it, expect } from 'vitest'
import { useRoleValidation } from '../use-role-validation'
import type { RoleData } from '@/stores/roles/types'

describe('useRoleValidation', () => {
  const { validateRoleData } = useRoleValidation()

  const validRole: RoleData = {
    id: 1,
    name: '管理者グループ',
    creditDebitAccess: true,
    reportAccess: true,
    inventoryAccess: false,
    editOrderAccess: true,
    transferOrderAccess: false,
    corporateMasterAccess: true,
    departmentMasterAccess: true,
    budgetAccess: false,
    constructionAccess: false,
    storageAccess: true,
    systemAdminAccess: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  }

  it('有効なロールデータの場合、バリデーションが成功する', () => {
    const result = validateRoleData(validRole)
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it('グループ名称が未入力の場合、バリデーションが失敗する', () => {
    const role = { ...validRole, name: '' }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('グループ名称')
  })

  it('グループ名称がnullの場合、バリデーションが失敗する', () => {
    const role = { ...validRole, name: null as unknown as string }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('グループ名称')
  })

  it('グループ名称がundefinedの場合、バリデーションが失敗する', () => {
    const role = { ...validRole, name: undefined as unknown as string }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('グループ名称')
  })

  it('グループ名称が空白文字のみの場合、バリデーションが失敗する', () => {
    const role = { ...validRole, name: '   ' }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('グループ名称')
  })

  it('グループ名称にタブ文字のみが含まれる場合、バリデーションが失敗する', () => {
    const role = { ...validRole, name: '\t\t' }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('グループ名称')
  })

  it('グループ名称に改行文字のみが含まれる場合、バリデーションが失敗する', () => {
    const role = { ...validRole, name: '\n\n' }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('グループ名称')
  })

  it('グループ名称が有効な値の場合、バリデーションが成功する（前後に空白あり）', () => {
    const role = { ...validRole, name: '  有効なグループ名  ' }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it('権限フラグがfalseでもバリデーションが成功する', () => {
    const role: RoleData = {
      ...validRole,
      creditDebitAccess: false,
      reportAccess: false,
      inventoryAccess: false,
      editOrderAccess: false,
      transferOrderAccess: false,
      corporateMasterAccess: false,
      departmentMasterAccess: false,
      budgetAccess: false,
      constructionAccess: false,
      storageAccess: false,
      systemAdminAccess: false,
    }
    const result = validateRoleData(role)
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it('最小限のロールデータでもバリデーションが成功する', () => {
    const minimalRole: RoleData = {
      id: 0,
      name: 'テストロール',
      creditDebitAccess: false,
      reportAccess: false,
      inventoryAccess: false,
      editOrderAccess: false,
      transferOrderAccess: false,
      corporateMasterAccess: false,
      departmentMasterAccess: false,
      budgetAccess: false,
      constructionAccess: false,
      storageAccess: false,
      systemAdminAccess: false,
      createdAt: '',
      updatedAt: '',
    }
    const result = validateRoleData(minimalRole)
    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })
})
