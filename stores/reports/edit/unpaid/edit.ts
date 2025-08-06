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

  // フロントエンド用データをAPI用データに変換（作成用）
  const transformToCreateRequest = (
    data: UnpaidDebit
  ): CreateUnpaidDebitRequest => {
    return {
      order_id: data.order.id,
      payee_id: data.payee.id,
      expected_amount: data.expectedAmount,
      category_id: data.categoryId,
      due_date: data.dueDate,
      reason: data.reason,
    }
  }

  // フロントエンド用データをAPI用データに変換（更新用）
  const transformToUpdateRequest = (
    data: UnpaidDebit
  ): UpdateUnpaidDebitRequest => {
    return {
      id: data.id,
      order_id: data.order.id,
      payee_id: data.payee.id,
      expected_amount: data.expectedAmount,
      category_id: data.categoryId,
      due_date: data.dueDate,
      reason: data.reason,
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
  const createUnpaidDebit = async (): Promise<
    ApiSuccessResponse<Record<string, unknown>>
  > => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    const requestData = transformToCreateRequest(unpaidDebit.value)
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/unpaid-debits',
      requestData
    )
  }

  /**
   * 未払いを更新
   */
  const updateUnpaidDebit = async (): Promise<
    ApiSuccessResponse<Record<string, unknown>>
  > => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    const requestData = transformToUpdateRequest(unpaidDebit.value)
    return await put<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebit.value.id}`,
      requestData
    )
  }

  /**
   * 未払いを削除
   */
  const deleteUnpaidDebit = async (): Promise<
    ApiSuccessResponse<Record<string, unknown>>
  > => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    return await del<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebit.value.id}`,
      {}
    )
  }

  /**
   * 引き去り処理
   */
  const payUnpaidDebit = async (
    actualAmount: number
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    const paymentData: PayUnpaidDebitRequest = {
      actual_amount: actualAmount,
    }
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebit.value.id}/pay`,
      paymentData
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
