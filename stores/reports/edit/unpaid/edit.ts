import type {
  UnpaidDebitApi,
  CreateUnpaidDebitRequest,
  UpdateUnpaidDebitRequest,
  PayUnpaidDebitRequest,
} from '@/stores/reports/edit/unpaid/types/api'
import type { UnpaidDebit } from '@/stores/reports/edit/unpaid/types'
import type { ApiSuccessResponse } from '@/stores/types/api'

const initialUnpaidDebit: UnpaidDebit[] = [
  {
    id: 0,
    order: {
      id: 0,
      code: '',
      name: '',
    },
    payee: {
      id: 0,
      name: '',
      code: '',
    },
    expectedAmount: 0,
    actualAmount: 0,
    profit: 0,
    categoryId: 0,
    dueDate: '',
    reason: '',
    employeeId: 0,
    lastName: '',
    firstName: '',
    createdAt: '',
    updatedAt: '',
  },
]

export const useUnpaidEditStore = defineStore('unpaidEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()

  // 編集中の未払いデータ
  const unpaidDebit = ref<UnpaidDebit[]>([...initialUnpaidDebit])

  // APIレスポンスをフロントエンド用データに変換
  const transformApiResponse = (apiData: UnpaidDebitApi[]): UnpaidDebit[] => {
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

  // フロントエンド用データをAPI用データに変換（作成用）
  const transformToCreateRequest = (
    data: UnpaidDebit[]
  ): CreateUnpaidDebitRequest[] => {
    return data.map((item) => ({
      order_id: item.order.id,
      payee_id: item.payee.id,
      expected_amount: item.expectedAmount,
      category_id: item.categoryId,
      due_date: item.dueDate,
      reason: item.reason,
    }))
  }

  // フロントエンド用データをAPI用データに変換（更新用）
  const transformToUpdateRequest = (
    data: UnpaidDebit[]
  ): UpdateUnpaidDebitRequest[] => {
    return data.map((item) => ({
      id: item.id,
      order_id: item.order.id,
      payee_id: item.payee.id,
      expected_amount: item.expectedAmount,
      category_id: item.categoryId,
      due_date: item.dueDate,
      reason: item.reason,
    }))
  }

  /**
   * 指定された未払いの詳細を取得
   */
  const getUnpaidDebit = async (
    unpaidDebitId: string
  ): Promise<UnpaidDebit[]> => {
    const response = await get<UnpaidDebitApi[]>(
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
  const updateUnpaidDebit = async (
    unpaidDebitId: string
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    const requestData = transformToUpdateRequest(unpaidDebit.value)
    return await put<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}`,
      requestData
    )
  }

  /**
   * 未払いを削除
   */
  const deleteUnpaidDebit = async (
    unpaidDebitId: string
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    return await del<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}`,
      {}
    )
  }

  /**
   * 引き去り処理
   */
  const payUnpaidDebit = async (
    unpaidDebitId: string,
    actualAmount: number
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    if (!unpaidDebit.value) {
      throw new Error('未払いデータが設定されていません')
    }
    const paymentData: PayUnpaidDebitRequest = {
      actual_amount: actualAmount,
    }
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}/pay`,
      paymentData
    )
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    unpaidDebit.value = { ...initialUnpaidDebit }
  }

  // 計算されたプロパティ
  const hasData = computed(() => unpaidDebit.value !== null)

  return {
    // データ
    unpaidDebit,

    // 計算されたプロパティ
    hasData,

    // アクション
    getUnpaidDebit,
    createUnpaidDebit,
    updateUnpaidDebit,
    deleteUnpaidDebit,
    payUnpaidDebit,
    resetStore,
  }
})
