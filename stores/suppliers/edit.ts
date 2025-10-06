import type { SupplierData } from '@/stores/suppliers/types'
import type {
  SupplierApiResponse,
  CreateSupplierRequest,
  UpdateSupplierRequest,
  accountCategory,
} from '@/stores/suppliers/types/api'

// 取引先フォームの初期データ
export const initialSupplierFormData: SupplierData = {
  id: 0,
  code: 0,
  name: '',
  supplierTypeId: 1,
  jdlRegisteredName: '',
  qualifiedBusinessNumber: '',
  bankName: '',
  bankCode: '',
  branchName: '',
  branchCode: '',
  accountType: null,
  accountNumber: '',
  accountHolderKana: '',
  phoneNumber: '',
  address: '',
  hasMutualAid: false,
  monthlyDebitDay: 0,
  remarks: '',
  createdAt: '',
  updatedAt: '',
}

export const useSupplierEditStore = defineStore('supplierEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const supplier = ref<SupplierData>({ ...initialSupplierFormData })

  // 取引先詳細取得（編集用）
  const getSupplierById = async (id: number) => {
    const response = await get<SupplierApiResponse>(`/v1/suppliers/${id}`)

    supplier.value = {
      id: Number(response.id),
      code: Number(response.code),
      name: response.name,
      supplierTypeId: response.supplier_type_id,
      jdlRegisteredName: response.jdl_registered_name,
      qualifiedBusinessNumber: response.qualified_business_number,
      bankName: response.bank_name ?? '',
      bankCode: response.bank_code ?? '',
      branchName: response.branch_name ?? '',
      branchCode: response.branch_code ?? '',
      accountType: response.account_type ?? null,
      accountNumber: response.account_number ?? '',
      accountHolderKana: response.account_holder_kana ?? '',
      phoneNumber: response.phone_number,
      address: response.address ?? '',
      hasMutualAid: response.has_mutual_aid,
      monthlyDebitDay: response.monthly_debit_day,
      remarks: response.remarks,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 取引先作成
  const sanitizeOptionalField = (value: string | null | undefined) => {
    if (value === null || value === undefined) {
      return undefined
    }

    const trimmed = value.trim()
    return trimmed === '' ? undefined : trimmed
  }

  const createSupplier = async () => {
    const supplierData: CreateSupplierRequest = {
      code: supplier.value.code,
      name: supplier.value.name,
      supplier_type_id: supplier.value.supplierTypeId,
      jdl_registered_name: supplier.value.jdlRegisteredName,
      qualified_business_number: supplier.value.qualifiedBusinessNumber,
      bank_name: sanitizeOptionalField(supplier.value.bankName),
      bank_code: sanitizeOptionalField(supplier.value.bankCode),
      branch_name: sanitizeOptionalField(supplier.value.branchName),
      branch_code: sanitizeOptionalField(supplier.value.branchCode),
      account_type: sanitizeOptionalField(supplier.value.accountType) as
        | accountCategory
        | undefined,
      account_number: sanitizeOptionalField(supplier.value.accountNumber),
      account_holder_kana: sanitizeOptionalField(
        supplier.value.accountHolderKana
      ),
      phone_number: supplier.value.phoneNumber,
      address: sanitizeOptionalField(supplier.value.address),
      has_mutual_aid: supplier.value.hasMutualAid,
      monthly_debit_day: supplier.value.monthlyDebitDay,
      remarks: supplier.value.remarks,
    }
    await post('/v1/suppliers', supplierData)
  }

  // 取引先更新
  const updateSupplier = async (id: number) => {
    const supplierData: UpdateSupplierRequest = {
      code: supplier.value.code,
      name: supplier.value.name,
      supplier_type_id: supplier.value.supplierTypeId,
      jdl_registered_name: supplier.value.jdlRegisteredName,
      qualified_business_number: supplier.value.qualifiedBusinessNumber,
      bank_name: sanitizeOptionalField(supplier.value.bankName),
      bank_code: sanitizeOptionalField(supplier.value.bankCode),
      branch_name: sanitizeOptionalField(supplier.value.branchName),
      branch_code: sanitizeOptionalField(supplier.value.branchCode),
      account_type: sanitizeOptionalField(supplier.value.accountType) as
        | accountCategory
        | undefined,
      account_number: sanitizeOptionalField(supplier.value.accountNumber),
      account_holder_kana: sanitizeOptionalField(
        supplier.value.accountHolderKana
      ),
      phone_number: supplier.value.phoneNumber,
      address: sanitizeOptionalField(supplier.value.address),
      has_mutual_aid: supplier.value.hasMutualAid,
      monthly_debit_day: supplier.value.monthlyDebitDay,
      remarks: supplier.value.remarks,
    }
    await put(`/v1/suppliers/${id}`, supplierData)
  }

  // フォームデータをリセット
  const resetSupplier = () => {
    supplier.value = { ...initialSupplierFormData }
  }

  // 取引先削除
  const deleteSupplier = async (id: number) => {
    await del(`/v1/suppliers/${id}`)
  }

  return {
    // State
    supplier,

    // Actions
    getSupplierById,
    createSupplier,
    updateSupplier,
    resetSupplier,
    deleteSupplier,
  }
})
