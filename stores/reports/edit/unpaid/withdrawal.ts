import dayjs from 'dayjs'
import type {
  UnpaidDebitsApi,
  PayUnpaidDebitRequest,
} from '@/stores/reports/edit/unpaid/types/api'
import type { ApiSuccessResponse } from '@/stores/types/api'
import type { WithdrawalUnpaidDebits } from '@/stores/reports/edit/unpaid/types/withdrawal'

/**
 * 未払い引き去り処理用のストア
 */
export const useUnpaidWithdrawalStore = defineStore('unpaidWithdrawal', () => {
  const { get, post } = useAuthenticatedFetch()

  // State
  const unpaidDebits = ref<WithdrawalUnpaidDebits>([])

  /**
   * APIレスポンスをフロントエンド用データに変換
   */
  const transformApiResponse = (
    apiData: UnpaidDebitsApi
  ): WithdrawalUnpaidDebits => {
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
      },
      expectedAmount: item.expected_amount,
      actualAmount: item.actual_amount,
      categoryId: item.category_id,
      dueDate: item.due_date,
      reason: item.reason,
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    }))
  }

  /**
   * 引き去り処理用の未払いデータを取得
   */
  const fetchUnpaidForWithdrawal = async ({ orderId }: { orderId: number }) => {
    const params: Record<string, unknown> = {
      'order-id': orderId,
    }
    const response = await get<UnpaidDebitsApi>('/v1/unpaid-debits', {
      params,
    })
    unpaidDebits.value = transformApiResponse(response)
  }

  /**
   * 引き去り処理を実行
   */
  const executeWithdrawal = async ({
    orderId,
    // UIから渡される対象年月（編集許可判定にのみ使用）
    withdrawalDate,
  }: {
    orderId: number
    withdrawalDate: string // YYYY-MM-01 など
  }): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    // 当月以前の支払期日データのみ対象（UIロジックと合わせる）
    const targetMonthStart = dayjs(withdrawalDate)
    const isEditableByMonth = (dueDate: string) => {
      const d = dayjs(dueDate)
      if (!d.isValid()) return false
      return (
        d.isSame(targetMonthStart.subtract(1, 'month'), 'month') ||
        d.isBefore(targetMonthStart.subtract(1, 'month'), 'month')
      )
    }

    const payload: PayUnpaidDebitRequest = {
      order_id: orderId,
      unpaid_debits: unpaidDebits.value
        .filter((u) => isEditableByMonth(u.dueDate))
        .map((u) => ({
          unpaid_debit_id: u.id,
          actual_amount: Number.isFinite(u.actualAmount)
            ? Math.trunc(u.actualAmount)
            : 0,
        })),
    }

    // 空送信は避ける
    if (payload.unpaid_debits.length === 0) {
      return {} as ApiSuccessResponse<Record<string, unknown>>
    }

    const res = await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/unpaid-debits/pay',
      payload
    )
    return res
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    unpaidDebits.value = []
  }

  /**
   * 実際の金額を更新
   */
  const updateActualAmount = (index: number, actualAmount: number) => {
    if (index >= 0 && index < unpaidDebits.value.length) {
      unpaidDebits.value[index].actualAmount = actualAmount
    }
  }

  return {
    // State
    unpaidDebits,

    // Actions
    fetchUnpaidForWithdrawal,
    executeWithdrawal,
    updateActualAmount,
    resetStore,
  }
})
