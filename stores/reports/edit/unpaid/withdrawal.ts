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
      actualAmount: item.actual_amount ?? 0,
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
    // ペイロードを構築
    const payload = buildWithdrawalPayload(orderId, withdrawalDate)

    // 空送信は避ける
    if (isPayloadEmpty(payload)) {
      return {} as ApiSuccessResponse<Record<string, unknown>>
    }

    // API送信
    return await sendWithdrawalRequest(payload)
  }

  /**
   * 編集可能判定関数を生成（対象月依存）
   * 単一責務: dueDateが編集可能かのみを判定
   */
  const createIsEditableByMonth = (withdrawalDate: string) => {
    const targetMonthStart = dayjs(withdrawalDate)
    const prevMonth = targetMonthStart.subtract(1, 'month')
    return (dueDate: string) => {
      const d = dayjs(dueDate)
      if (!d.isValid()) return false
      return d.isSame(prevMonth, 'month') || d.isBefore(prevMonth, 'month')
    }
  }

  /**
   * 金額の正規化
   * 単一責務: 数値をAPI仕様の整数へ丸め/補正
   */
  const normalizeActualAmount = (amount: number) =>
    Number.isFinite(amount) ? Math.trunc(amount) : 0

  /**
   * ペイロード構築
   * 単一責務: ストア状態と入力からAPI用リクエストを構築
   */
  const buildWithdrawalPayload = (
    orderId: number,
    withdrawalDate: string
  ): PayUnpaidDebitRequest => {
    const isEditable = createIsEditableByMonth(withdrawalDate)
    return {
      order_id: orderId,
      unpaid_debits: unpaidDebits.value
        .filter((u) => isEditable(u.dueDate))
        .map((u) => ({
          unpaid_debit_id: u.id,
          actual_amount: normalizeActualAmount(u.actualAmount),
        })),
    }
  }

  /**
   * ペイロード空チェック
   * 単一責務: 未払い配列の空判定のみ
   */
  const isPayloadEmpty = (payload: PayUnpaidDebitRequest) =>
    payload.unpaid_debits.length === 0

  /**
   * API送信
   * 単一責務: リクエスト送信とレスポンス返却のみ
   */
  const sendWithdrawalRequest = async (
    payload: PayUnpaidDebitRequest
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/unpaid-debits/pay',
      payload
    )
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
