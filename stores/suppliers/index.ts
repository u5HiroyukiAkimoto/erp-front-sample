import type { SupplierData } from '@/stores/suppliers/types'
import type { SupplierApiResponse } from '@/stores/suppliers/types/api'

export const useSupplierStore = defineStore('supplier', () => {
  const { get } = useAuthenticatedFetch()
  const suppliers = ref<SupplierData[]>([])

  const fetchSuppliers = async () => {
    const response = await get<SupplierApiResponse[]>('/v1/suppliers')

    suppliers.value = response.map((supplier) => ({
      id: Number(supplier.id), // id
      code: Number(supplier.code), // 取引先コード
      name: supplier.name, // 取引先名
      supplierTypeId: supplier.supplier_type_id, // 取引先種別
      jdlRegisteredName: supplier.jdl_registered_name, // JDL登録取引先名
      qualifiedBusinessNumber: supplier.qualified_business_number, // 事業者番号
      bankName: supplier.bank_name ?? '', // 銀行名
      bankCode: supplier.bank_code ?? '', // 金融機関コード
      branchName: supplier.branch_name ?? '', // 支店名
      branchCode: supplier.branch_code ?? '', // 支店コード
      accountType: supplier.account_type ?? null, // 口座種別
      accountNumber: supplier.account_number ?? '', // 口座番号
      accountHolderKana: supplier.account_holder_kana ?? '', // 口座名義人カナ
      phoneNumber: supplier.phone_number, // 電話番号
      address: supplier.address ?? '', // 住所
      hasMutualAid: supplier.has_mutual_aid, // 相互援助
      monthlyDebitDay: supplier.monthly_debit_day, // 毎月の支払日
      remarks: supplier.remarks, // 備考
      createdAt: supplier.created_at, // 作成日時
      updatedAt: supplier.updated_at, // 更新日時
    }))
  }

  return {
    suppliers,
    fetchSuppliers,
  }
})
