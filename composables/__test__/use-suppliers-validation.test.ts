import { describe, it, expect } from 'vitest'
import { useSupplierValidation } from '~/composables/suppliers/use-suppliers-validation'
import type { SupplierData } from '~/stores/suppliers/types'

const createSupplier = (
  overrides: Partial<SupplierData> = {}
): SupplierData => ({
  id: 1,
  code: 100,
  name: '取引先名',
  supplierTypeId: 2,
  jdlRegisteredName: 'JDL取引先名',
  qualifiedBusinessNumber: 'T1234567890123',
  bankName: '銀行名',
  bankCode: '0001',
  branchName: '本店',
  branchCode: '001',
  accountType: '1',
  accountNumber: '1234567',
  accountHolderKana: 'カナ',
  phoneNumber: '03-1234-5678',
  address: '東京都千代田区',
  hasMutualAid: false,
  monthlyDebitDay: 15,
  remarks: '',
  createdAt: '',
  updatedAt: '',
  ...overrides,
})

describe('useSupplierValidation', () => {
  const { validateSupplierData } = useSupplierValidation()

  it('売上取引先では銀行口座関連の未入力を許容する', () => {
    const supplier = createSupplier({
      supplierTypeId: 1,
      bankName: '',
      bankCode: '',
      branchName: '',
      branchCode: '',
      accountType: null,
      accountNumber: '',
      accountHolderKana: '',
      address: '',
    })

    const result = validateSupplierData(supplier)

    expect(result.isValid).toBe(true)
    expect(result.errors).toHaveLength(0)
  })

  it('支払取引先では銀行口座関連が必須のままである', () => {
    const supplier = createSupplier({
      bankName: '',
      bankCode: '',
      branchName: '',
      branchCode: '',
      accountType: null,
      accountNumber: '',
      accountHolderKana: '',
      address: '',
    })

    const result = validateSupplierData(supplier)

    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('銀行名')
    expect(result.errors).toContain('金融機関コード')
    expect(result.errors).toContain('支店名')
    expect(result.errors).toContain('支店コード')
    expect(result.errors).toContain('口座種別')
    expect(result.errors).toContain('口座番号')
    expect(result.errors).toContain('口座名義')
    expect(result.errors).not.toContain('所在地')
  })
})
