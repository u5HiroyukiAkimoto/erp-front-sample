import dayjs from 'dayjs'
import type {
  UnpaidDebitsApi,
  PayUnpaidDebitRequest,
} from '@/stores/reports/edit/unpaid/types/api'
import type { ApiSuccessResponse } from '@/stores/types/api'
import type { WithdrawalUnpaidDebit } from '@/stores/reports/edit/unpaid/types/withdrawal'

/**
 * 未払い引き去り処理用のストア
 */
export const useUnpaidWithdrawalStore = defineStore('unpaidWithdrawal', () => {
  const { get, post } = useAuthenticatedFetch()

  // State
  const unpaidDebits = ref<WithdrawalUnpaidDebit[]>([])
  // ユーザーが操作（金額 or 理由変更）したレコードIDを保持
  // Set を使って重複追加を避ける（リアクティブ性は不要なため通常の変数でOK）
  const modifiedIds = new Set<number>()

  /**
   * APIレスポンスをフロントエンド用データに変換
   */
  const transformApiResponse = (
    apiData: UnpaidDebitsApi
  ): WithdrawalUnpaidDebit[] => {
    return apiData.map((item) => ({
      id: item.id,
      payeeName: item.payee.name,
      expectedAmount: item.expected_amount,
      actualAmount: item.actual_amount ?? 0,
      categoryId: item.category_id,
      dueDate: item.due_date,
      reason: item.reason,
      createdAt: item.created_at,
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

    if (isPayloadEmpty(payload)) {
      // 対象が無い場合はPOSTせず空の成功レスポンスを返す
      const empty: ApiSuccessResponse<Record<string, unknown>> = {}
      return empty
    }

    // API送信
    return await sendWithdrawalRequest(payload)
  }

  /**
   * 編集可能判定関数を生成（対象月依存）
   * createdAt が編集可能かのみを判定
   */
  const createIsEditableByMonth = (withdrawalDate: string) => {
    const targetMonthStart = dayjs(withdrawalDate)
    const prevMonth = targetMonthStart.subtract(1, 'month')
    return (createdAt: string) => {
      const d = dayjs(createdAt)
      if (!d.isValid()) return false
      return d.isSame(prevMonth, 'month') || d.isBefore(prevMonth, 'month')
    }
  }

  /**
   * 金額の正規化
   * 数値をAPI仕様の整数へ丸め/補正
   */
  const normalizeActualAmount = (amount: number) =>
    Number.isFinite(amount) ? Math.trunc(amount) : 0

  /**
   * ペイロード構築
   * ストア状態と入力からAPI用リクエストを構築
   */
  const buildWithdrawalPayload = (
    orderId: number,
    withdrawalDate: string
  ): PayUnpaidDebitRequest => {
    const isEditable = createIsEditableByMonth(withdrawalDate)
    return {
      order_id: orderId,
      unpaid_debits: unpaidDebits.value
        // 編集可能かつユーザーが操作したものだけ送信
        .filter((u) => isEditable(u.createdAt) && modifiedIds.has(u.id))
        .map((u) => ({
          unpaid_debit_id: u.id,
          actual_amount: normalizeActualAmount(u.actualAmount),
          reason: u.reason,
        })),
    }
  }

  /**
   * ペイロード空チェック
   * 未払い配列の空判定のみ
   */
  const isPayloadEmpty = (payload: PayUnpaidDebitRequest) =>
    payload.unpaid_debits.length === 0

  /**
   * API送信
   * リクエスト送信とレスポンス返却のみ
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
    modifiedIds.clear()
  }

  /**
   * 実際の金額を更新（idベースで更新）
   */
  const updateActualAmount = (id: number, actualAmount: number) => {
    const target = unpaidDebits.value.find((u) => u.id === id)
    if (!target) return
    target.actualAmount = actualAmount
    modifiedIds.add(id)
  }

  /**
   * 理由を更新（idベースで更新）
   */
  const updateReason = (id: number, reason: string) => {
    const target = unpaidDebits.value.find((u) => u.id === id)
    if (!target) return
    target.reason = reason
    modifiedIds.add(id)
  }

  /**
   * ユーザー操作済みの未払い一覧を取得
   */
  const getModifiedUnpaidDebits = () =>
    unpaidDebits.value.filter((u) => modifiedIds.has(u.id))

  return {
    // State
    unpaidDebits,

    // Actions
    fetchUnpaidForWithdrawal,
    executeWithdrawal,
    updateActualAmount,
    updateReason,
    resetStore,
    getModifiedUnpaidDebits,
  }
})
