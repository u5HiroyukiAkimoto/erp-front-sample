import type { SupplierData } from '@/stores/suppliers/types'

export interface supplierValidationResult {
  isValid: boolean
  errors: string[]
}

export const useSupplierValidation = () => {
  const validateSupplierData = (
    supplier: SupplierData
  ): supplierValidationResult => {
    const errors: string[] = []

    // 銀行・口座フィールドの必須条件
    const isSupplierTypeDebit = supplier.supplierTypeId === 2

    // 取引先ID（必須）
    if (!supplier.code || supplier.code <= 0) {
      errors.push('取引先ID')
    }

    // 取引先名（必須）
    if (!supplier.name || supplier.name.trim() === '') {
      errors.push('取引先名')
    }

    // JDL取引先名（必須）
    if (
      !supplier.jdlRegisteredName ||
      supplier.jdlRegisteredName.trim() === ''
    ) {
      errors.push('JDL取引先名')
    }

    if (isSupplierTypeDebit) {
      // 口座種別（必須）
      if (!supplier.accountType || `${supplier.accountType}`.trim() === '') {
        errors.push('口座種別')
      }

      // 銀行名（必須）
      if (!supplier.bankName || supplier.bankName.trim() === '') {
        errors.push('銀行名')
      }

      // 金融機関コード（必須）
      if (!supplier.bankCode || supplier.bankCode.trim() === '') {
        errors.push('金融機関コード')
      }

      // 支店名（必須）
      if (!supplier.branchName || supplier.branchName.trim() === '') {
        errors.push('支店名')
      }

      // 支店コード（必須）
      if (!supplier.branchCode || supplier.branchCode.trim() === '') {
        errors.push('支店コード')
      }

      // 口座番号（必須）
      if (!supplier.accountNumber || supplier.accountNumber.trim() === '') {
        errors.push('口座番号')
      }

      // 口座名義（必須）
      if (
        !supplier.accountHolderKana ||
        supplier.accountHolderKana.trim() === ''
      ) {
        errors.push('口座名義')
      }
    }

    // 毎月支払期限日（必須）
    if (!supplier.monthlyDebitDay || supplier.monthlyDebitDay <= 0) {
      errors.push('毎月支払期限日')
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  return {
    validateSupplierData,
  }
}
