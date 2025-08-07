import type { CreateUnpaidDebitRequest } from '@/stores/reports/edit/unpaid/types/api'
import type { CreateUnpaidForm } from '@/stores/reports/edit/unpaid/types'
import type { ApiSuccessResponse } from '@/stores/types/api'

// 新規追加される未払いデータ（編集可能）
const initialNewUnpaidDebit: CreateUnpaidForm[] = []

export const useUnpaidEditStore = defineStore('unpaidEdit', () => {
  // eslint-disable-next-line no-unused-vars
  const { get: _get, post, put, delete: del } = useAuthenticatedFetch()

  // 新規追加の未払いデータ（編集・削除可能）
  const newUnpaidDebit = ref<CreateUnpaidForm[]>([...initialNewUnpaidDebit])

  // フロントエンド用データをAPI用データに変換（作成用）
  const transformToCreateRequest = (
    data: CreateUnpaidForm[]
  ): CreateUnpaidDebitRequest[] => {
    return data.map((item) => ({
      order_id: item.orderId,
      payee_id: item.payeeId,
      expected_amount: item.expectedAmount,
      category_id: item.categoryId,
      due_date: item.dueDate,
      reason: item.reason,
    }))
  }

  /**
   * 新規未払い項目を追加
   */
  const addNewUnpaidItem = (item: Partial<CreateUnpaidForm>) => {
    const newItem: CreateUnpaidForm = {
      orderId: item.orderId || 0,
      payeeId: item.payeeId || 0,
      expectedAmount: item.expectedAmount || 0,
      categoryId: item.categoryId || 1,
      dueDate: item.dueDate || '',
      reason: item.reason || '',
    }
    newUnpaidDebit.value.push(newItem)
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
   * 新規未払い項目を削除
   */
  const removeNewUnpaidItem = (index: number) => {
    if (index >= 0 && index < newUnpaidDebit.value.length) {
      newUnpaidDebit.value.splice(index, 1)
    }
  }

  /**
   * 未払いを作成
   */
  const createUnpaidDebit = async (): Promise<
    ApiSuccessResponse<Record<string, unknown>>
  > => {
    if (newUnpaidDebit.value.length === 0) {
      throw new Error('新規未払いデータが設定されていません')
    }
    const requestData = transformToCreateRequest(newUnpaidDebit.value)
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
    if (newUnpaidDebit.value.length === 0) {
      throw new Error('新規未払いデータが設定されていません')
    }
    const requestData = transformToCreateRequest(newUnpaidDebit.value)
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
    return await del<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/unpaid-debits/${unpaidDebitId}`,
      {}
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

    // アクション
    createUnpaidDebit,
    updateUnpaidDebit,
    deleteUnpaidDebit,
    resetStore,

    // 新規データ管理用アクション
    addNewUnpaidItem,
    updateNewUnpaidItem,
    removeNewUnpaidItem,
  }
})
