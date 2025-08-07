// 一覧画面で使用するストア
import type { UnpaidDebits } from '@/stores/reports/edit/unpaid/types'
import type { UnpaidDebitsApi } from '@/stores/reports/edit/unpaid/types/api'

export const useUnpaidStore = defineStore('unpaid', () => {
  const { get } = useAuthenticatedFetch()
  const unpaidDebits = ref<UnpaidDebits>([])

  // APIレスポンスをフロントエンド用データに変換
  const transformApiResponse = (apiData: UnpaidDebitsApi): UnpaidDebits => {
    return apiData.map((item) => ({
      id: item.id,
      order: {
        id: item.order.id,
        code: item.order.code,
        name: item.order.name,
      },
      payee: {
        id: item.payee.id,
        name: item.payee.name,
        code: item.payee.code,
      },
      expectedAmount: item.expected_amount,
      actualAmount: item.actual_amount,
      profit: item.profit,
      categoryId: item.category_id,
      dueDate: item.due_date,
      reason: item.reason,
      employeeId: item.employee_id,
      lastName: item.last_name,
      firstName: item.first_name,
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    }))
  }

  // 未払い一覧取得
  const fetchUnpaidDebits = async ({
    orderId,
    date,
  }: {
    orderId: number
    date: string
  }) => {
    const params: Record<string, unknown> = {
      'order-id': orderId,
      date, // YYYY-MM-DD形式で渡す
    }
    const response = await get<UnpaidDebitsApi>('/v1/unpaid-debits', {
      params,
    })
    unpaidDebits.value = transformApiResponse(response)
  }

  return {
    // State
    unpaidDebits,

    // Actions
    fetchUnpaidDebits,
  }
})
