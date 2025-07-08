import type { SupplierData } from '@/stores/suppliers/types'
import type { SupplierApiResponse } from '@/stores/suppliers/types/api'

export const useSupplierStore = defineStore('supplier', () => {
  const { get } = useAuthenticatedFetch()
  const suppliers = ref<SupplierData[]>([])

  const fetchSuppliers = async () => {
    const response = await get<SupplierApiResponse[]>('/v1/suppliers')

    suppliers.value = response.map((supplier) => ({
      id: supplier.id,
      code: supplier.code,
      name: supplier.name,
      qualifiedBusinessNumber: supplier.qualified_business_number,
      costType: supplier.cost_type,
      monthlyDebitDay: supplier.monthly_debit_day,
      createdAt: supplier.created_at,
      updatedAt: supplier.updated_at,
    }))
  }

  return {
    suppliers,
    fetchSuppliers,
  }
})
