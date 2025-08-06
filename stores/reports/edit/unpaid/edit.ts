import type {
  UnpaidDebitApi,
  CreateUnpaidDebitRequest,
  UpdateUnpaidDebitRequest,
  PayUnpaidDebitRequest,
} from '@/stores/reports/edit/unpaid/types/api'
import type { UnpaidDebit } from '@/stores/reports/edit/unpaid/types'
import type { ApiSuccessResponse } from '@/stores/types/api'

export const useUnpaidEditStore = defineStore('unpaidEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()

  // 編集中の未払いデータ
  const unpaidDebit = ref<UnpaidDebit | null>(null)

  // APIレスポンスをフロントエンド用データに変換
  const transformApiResponse = (apiData: UnpaidDebitApi): UnpaidDebit => {
    return {
      id: apiData.id,
      order: {
        id: apiData.order.id,
        code: apiData.order.code,
        name: apiData.order.name,
      },
      payee: {
        id: apiData.payee.id,
        name: apiData.payee.name,
        code: apiData.payee.code,
      },
      expectedAmount: apiData.expected_amount,
      actualAmount: apiData.actual_amount,
      profit: apiData.profit,
      categoryId: apiData.category_id,
      dueDate: apiData.due_date,
      reason: apiData.reason,
      employeeId: apiData.employee_id,
      lastName: apiData.last_name,
      firstName: apiData.first_name,
      createdAt: apiData.created_at,
      updatedAt: apiData.updated_at,
    }
  }

  /**
   * 指定された未払いの詳細を取得
   */
  const fetchUnpaidDebit = async (
    unpaidDebitId: number
  ): Promise<UnpaidDebit> => {
    const response = await get<UnpaidDebitApi>(
      `/v1/unpaid-debits/${unpaidDebitId}`
    )
    const transformedData = transformApiResponse(response)
    unpaidDebit.value = transformedData
    return transformedData
  }

  /**
   * 未払いを作成
   */
  const createUnpaidDebit = async (
    data: CreateUnpaidDebitRequest
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/unpaid-debits',
      data
    )
  }

  /**
   * 未払いを更新
   */
  const updateUnpaidDebit = async (
    unpaidDebitId: number,
    data: UpdateUnpaidDebitRequest
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    return await put<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}`,
      data
    )
  }

  /**
   * 未払いを削除
   */
  const deleteUnpaidDebit = async (
    unpaidDebitId: number
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    return await del<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}`,
      {}
    )
  }

  /**
   * 引き去り処理
   */
  const payUnpaidDebit = async (
    unpaidDebitId: number,
    data: PayUnpaidDebitRequest
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}/pay`,
      data
    )
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    unpaidDebit.value = null
  }

  // 計算されたプロパティ
  const hasData = computed(() => unpaidDebit.value !== null)

  // 支払い済みかどうか（actual_amountが設定されているか）
  const isPaid = computed(() => {
    return (
      unpaidDebit.value?.actualAmount !== undefined &&
      unpaidDebit.value.actualAmount > 0
    )
  })

  return {
    // データ
    unpaidDebit,

    // 計算されたプロパティ
    hasData,
    isPaid,

    // アクション
    fetchUnpaidDebit,
    createUnpaidDebit,
    updateUnpaidDebit,
    deleteUnpaidDebit,
    payUnpaidDebit,
    resetStore,
  }
})
