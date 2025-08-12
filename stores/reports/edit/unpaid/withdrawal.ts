import type { UnpaidDebits } from '@/stores/reports/edit/unpaid/types'
import type {
  UnpaidDebitsApi,
  WithdrawalResponse,
} from '@/stores/reports/edit/unpaid/types/api'

/**
 * 未払い引き去り処理用のストア
 */
export const useUnpaidWithdrawalStore = defineStore('unpaidWithdrawal', () => {
  // eslint-disable-next-line no-unused-vars
  const { get: _get, put: _put } = useAuthenticatedFetch()

  // State
  const unpaidDebits = ref<UnpaidDebits>([])
  const withdrawalLimit = ref<number | null>(null) // 引き去り処理の上限金額

  /**
   * APIレスポンスをフロントエンド用データに変換
   */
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

  /**
   * 引き去り処理用の未払いデータを取得
   */
  const fetchUnpaidForWithdrawal = async ({
    orderId,
    // eslint-disable-next-line no-unused-vars
    date: _date,
  }: {
    orderId: number
    date: string
  }) => {
    // TODO: 一時的なダミーデータ（API実装後に削除）
    const dummyData: UnpaidDebitsApi = [
      {
        id: 1,
        order: {
          id: orderId,
          code: 'ORD-001',
          name: '◯◯ビル新築工事',
        },
        payee: {
          id: 1,
          name: '◯◯電気株式会社',
          code: 'SUP-001',
        },
        expected_amount: 150000,
        actual_amount: 140000,
        profit: 10000,
        category_id: 1,
        due_date: '2025-05-01',
        reason: '材料費の支払い遅延',
        employee_id: 1,
        last_name: '山田',
        first_name: '太郎',
        created_at: '2025-08-01T10:00:00',
        updated_at: '2025-08-01T10:00:00',
      },
      {
        id: 2,
        order: {
          id: orderId,
          code: 'ORD-001',
          name: '◯◯ビル新築工事',
        },
        payee: {
          id: 2,
          name: '◯◯建設株式会社',
          code: 'SUP-002',
        },
        expected_amount: 250000,
        actual_amount: 230000,
        profit: 20000,
        category_id: 2,
        due_date: '2025-10',
        reason: '外注費の支払い遅延',
        employee_id: 1,
        last_name: '山田',
        first_name: '太郎',
        created_at: '2025-08-01T11:00:00',
        updated_at: '2025-08-01T11:00:00',
      },
      {
        id: 3,
        order: {
          id: orderId,
          code: 'ORD-001',
          name: '◯◯ビル新築工事',
        },
        payee: {
          id: 3,
          name: '◯◯資材株式会社',
          code: 'SUP-003',
        },
        expected_amount: 80000,
        actual_amount: 75000,
        profit: 5000,
        category_id: 1,
        due_date: '2025-11',
        reason: '資材費の支払い遅延',
        employee_id: 2,
        last_name: '佐藤',
        first_name: '花子',
        created_at: '2025-08-01T12:00:00',
        updated_at: '2025-08-01T12:00:00',
      },
    ]

    // ダミーデータを設定
    unpaidDebits.value = transformApiResponse(dummyData)

    // TODO: ダミーの上限金額を設定（実際のAPIでは取得する）
    withdrawalLimit.value = 500000 // 50万円の上限

    // 実際のAPI呼び出し（現在はコメントアウト）
    // const params: Record<string, unknown> = {
    //   'order-id': orderId,
    //   date: date, // YYYY-MM-DD形式で渡す
    // }
    // const response = await get<UnpaidDebitsApi>('/v1/unpaid-debits/withdrawal', {
    //   params,
    // })
    // unpaidDebits.value = transformApiResponse(response)

    // 上限金額も取得
    // const limitResponse = await get<{limit: number}>('/v1/unpaid-debits/withdrawal-limit', {
    //   params: { 'order-id': orderId }
    // })
    // withdrawalLimit.value = limitResponse.limit
  }

  /**
   * 引き去り処理を実行
   */
  const executeWithdrawal = async ({
    // eslint-disable-next-line no-unused-vars
    orderId: _orderId,
    // eslint-disable-next-line no-unused-vars
    withdrawalDate: _withdrawalDate,
  }: {
    orderId: number
    withdrawalDate: string
  }): Promise<WithdrawalResponse> => {
    // TODO: 実際のAPI呼び出し（現在はダミーレスポンス）
    const dummyResponse: WithdrawalResponse = {
      success: true,
      message: '引き去り処理が正常に完了しました',
      processed_count: 0,
    }

    return dummyResponse

    // 実際のAPI呼び出し（現在はコメントアウト）
    // const requestData: WithdrawalRequest = {
    //   order_id: orderId,
    //   withdrawal_date: withdrawalDate,
    //   unpaid_debit_ids: selectedItems.value,
    // }
    // const response = await put<WithdrawalResponse>('/v1/unpaid-debits/withdrawal', requestData)
    //
    // // 引き去り処理完了後、選択をクリアしてデータを再取得
    // selectedItems.value = []
    // await fetchUnpaidForWithdrawal({ orderId, date: withdrawalDate })
    //
    // return response
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    unpaidDebits.value = []
    withdrawalLimit.value = null
  }

  /**
   * 実際の金額を更新
   */
  const updateActualAmount = (index: number, actualAmount: number) => {
    if (index >= 0 && index < unpaidDebits.value.length) {
      unpaidDebits.value[index].actualAmount = actualAmount
    }
  }

  /**
   * 現在の引き去り予定金額の合計を計算
   */
  const totalWithdrawalAmount = computed(() => {
    return unpaidDebits.value.reduce(
      (total, item) => total + item.actualAmount,
      0
    )
  })

  return {
    // State
    unpaidDebits,
    withdrawalLimit,

    // Computed
    totalWithdrawalAmount,

    // Actions
    fetchUnpaidForWithdrawal,
    executeWithdrawal,
    updateActualAmount,
    resetStore,
  }
})
