import type {
  CreateUnpaidDebitRequest,
  UnpaidDebitsApi,
} from '@/stores/reports/edit/unpaid/types/api'
import type {
  CreateUnpaidForm,
  UnpaidDebits,
} from '@/stores/reports/edit/unpaid/types'
import type { ApiSuccessResponse } from '@/stores/types/api'
import dayjs from 'dayjs'

// 新規追加される未払いデータ（編集可能）
const initialNewUnpaidDebit: CreateUnpaidForm[] = [
  {
    payeeId: null,
    expectedAmount: 0,
    categoryId: 1,
    dueDate: '',
    reason: '',
    isEditable: true,
  },
]

export const useUnpaidEditStore = defineStore('unpaidEdit', () => {
  const { post, get } = useAuthenticatedFetch()

  const unpaidDebits = ref<UnpaidDebits>([])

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
  const fetchUnpaidDebits = async ({ orderId }: { orderId: number }) => {
    const params: Record<string, unknown> = {
      'order-id': orderId,
    }
    const response = await get<UnpaidDebitsApi>('/v1/unpaid-debits', {
      params,
    })
    unpaidDebits.value = transformApiResponse(response)
    const targetUnpaidList = response.filter((item) =>
      dayjs(item.created_at).isSame(dayjs(), 'month')
    )
    if (targetUnpaidList.length > 0) {
      newUnpaidDebit.value = []
      const validUpdates: CreateUnpaidForm[] = targetUnpaidList.map((res) => ({
        payeeId: res.payee.id,
        expectedAmount: res.expected_amount,
        categoryId: res.category_id,
        dueDate: res.due_date,
        reason: res.reason,
        isEditable: true,
      }))
      newUnpaidDebit.value = [...newUnpaidDebit.value, ...validUpdates]
    }
  }

  // 新規追加の未払いデータ（編集・削除可能）
  const newUnpaidDebit = ref<CreateUnpaidForm[]>([...initialNewUnpaidDebit])

  // フロントエンド用データをAPI用データに変換（作成用）
  const transformToCreateRequest = (
    orderId: string
  ): CreateUnpaidDebitRequest => {
    return {
      order_id: orderId,
      unpaid_debits: newUnpaidDebit.value.map((item, index) => {
        if (item.payeeId === null) {
          throw new Error(`支払先が未選択の項目があります（${index + 1}行目）`)
        }
        return {
          payee_id: item.payeeId,
          expected_amount: item.expectedAmount,
          category_id: item.categoryId,
          due_date: (() => {
            const parsedDate = dayjs(item.dueDate, 'YYYY-MM-DD', true)
            if (
              parsedDate.isValid() &&
              parsedDate.format('YYYY-MM-DD') === item.dueDate
            ) {
              return item.dueDate
            } else {
              return item.dueDate + '-01'
            }
          })(),
          reason: item.reason,
        }
      }),
    }
  }

  /**
   * 新規未払い項目を追加
   */
  const addNewUnpaidItem = () => {
    newUnpaidDebit.value = [...newUnpaidDebit.value, ...initialNewUnpaidDebit]
  }

  /**
   * 新規未払い項目を削除
   */
  const removeNewUnpaidItem = (index: number) => {
    if (index >= 0 && index < newUnpaidDebit.value.length) {
      newUnpaidDebit.value.splice(index, 1)
    }
  }

  /**
   * 新規未払い項目を更新
   */
  const updateNewUnpaidItem = (
    index: number,
    updates: Partial<CreateUnpaidForm>
  ) => {
    if (index >= 0 && index < newUnpaidDebit.value.length) {
      newUnpaidDebit.value[index] = {
        ...newUnpaidDebit.value[index],
        ...updates,
      }
    }
  }

  /**
   * 未払いを作成
   */
  const createUnpaidDebit = async (
    orderId: string
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    if (newUnpaidDebit.value.length === 0) {
      throw new Error('新規未払いデータが設定されていません')
    }
    const requestData = transformToCreateRequest(orderId)
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/unpaid-debits',
      requestData
    )
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    newUnpaidDebit.value = [...initialNewUnpaidDebit]
  }

  return {
    // データ
    newUnpaidDebit, // 新規追加データ（編集可能）
    unpaidDebits,

    // アクション
    fetchUnpaidDebits,
    createUnpaidDebit,
    resetStore,

    // 新規データ管理用アクション
    addNewUnpaidItem,
    removeNewUnpaidItem,
    updateNewUnpaidItem,
  }
})
