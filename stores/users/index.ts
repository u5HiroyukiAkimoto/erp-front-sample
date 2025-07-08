import type { LocationQuery } from 'vue-router'
import type { UserData } from '@/components/containers/users/types'
import type { GetUsersParams, UserApiResponse } from '@/stores/users/types/api'
import type { SearchUsers } from '@/components/containers/users/types/search'

export const useUserStore = defineStore('user', () => {
  const { get } = useAuthenticatedFetch()
  const users = ref<UserData[]>([])

  const fetchUsers = async (query?: LocationQuery) => {
    const params = {
      ...query,
    }

    const response = await get<UserApiResponse[]>('/v1/users', {
      params,
    })

    users.value = response.map((user) => ({
      id: user.id,
      code: user.code,
      name: user.name,
      siteCode: user.site_code,
      projectName: user.project_name,
      supplierName: user.supplier_name,
      creditsCount: user.credits_count,
      debitsCount: user.debits_count,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    }))
  }

  const fetchUsersFromSearch = async (searchConditions: SearchUsers) => {
    // 検索条件をAPIパラメータに変換
    const fieldMapping: Record<keyof SearchUsers, keyof GetUsersParams> = {
      code: 'code',
      name: 'name',
      siteCode: 'site-code',
      projectName: 'project-name',
      departmentId: 'department-id',
      managerName: 'manager-name',
      constructionStatus: 'construction-status',
    }

    const params: GetUsersParams = {}
    Object.entries(searchConditions).forEach(([key, value]) => {
      if (value) {
        const apiKey = fieldMapping[key as keyof SearchUsers]
        if (apiKey) {
          params[apiKey] = value
        }
      }
    })

    const response = await get<UserApiResponse[]>('/v1/users', {
      params,
    })

    users.value = response.map((user) => ({
      id: user.id,
      code: user.code,
      name: user.name,
      siteCode: user.site_code,
      projectName: user.project_name,
      supplierName: user.supplier_name,
      creditsCount: user.credits_count,
      debitsCount: user.debits_count,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
    }))
  }

  return {
    users,
    fetchUsers,
    fetchUsersFromSearch,
  }
})
