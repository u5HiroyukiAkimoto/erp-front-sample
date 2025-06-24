import type { SupplierData } from '@/stores/suppliers/types'
import type { SupplierApiResponse } from '@/stores/suppliers/types/api'

export const useSupplierStore = defineStore('supplier', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const suppliers = ref<SupplierData[]>([])

  const fetchSuppliers = async () => {
    const response = await $fetch<SupplierApiResponse[]>('/v1/suppliers', {
      method: 'GET',
      baseURL: BASE_URL,
    })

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
