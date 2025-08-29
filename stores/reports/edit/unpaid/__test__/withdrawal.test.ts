import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUnpaidWithdrawalStore } from '~/stores/reports/edit/unpaid/withdrawal'

// useAuthenticatedFetch のモック
const mockGet = vi.fn()
const mockPost = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
  post: mockPost,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useUnpaidWithdrawalStore', () => {
  let store: ReturnType<typeof useUnpaidWithdrawalStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useUnpaidWithdrawalStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('初期状態', () => {
    it('unpaidDebits が空配列で初期化される', () => {
      expect(store.unpaidDebits).toEqual([])
    })
  })

  describe('fetchUnpaidForWithdrawal', () => {
    it('orderId を付けて未払い引き去り対象を取得・整形する', async () => {
      const apiResponse = [
        {
          id: 1,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 100, name: '株式会社テスト' },
          expected_amount: 120000,
          actual_amount: 0,
          category_id: 5,
          due_date: '2024-01-15',
          reason: '請求書No.123',
          created_at: '2024-01-01T00:00:00Z',
          updated_at: '2024-01-02T00:00:00Z',
        },
        {
          id: 2,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 101, name: '有限会社テスト' },
          expected_amount: 50000,
          actual_amount: 1000,
          category_id: 6,
          due_date: '2024-02-10',
          reason: '請求書No.124',
          created_at: '2024-02-01T00:00:00Z',
          updated_at: '2024-02-02T00:00:00Z',
        },
      ]

      mockGet.mockResolvedValue(apiResponse)

      await store.fetchUnpaidForWithdrawal({ orderId: 10 })

      expect(mockGet).toHaveBeenCalledWith('/v1/unpaid-debits', {
        params: { 'order-id': 10 },
      })

      expect(store.unpaidDebits).toEqual([
        {
          id: 1,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 100, name: '株式会社テスト' },
          expectedAmount: 120000,
          actualAmount: 0,
          categoryId: 5,
          dueDate: '2024-01-15',
          reason: '請求書No.123',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
        {
          id: 2,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 101, name: '有限会社テスト' },
          expectedAmount: 50000,
          actualAmount: 1000,
          categoryId: 6,
          dueDate: '2024-02-10',
          reason: '請求書No.124',
          createdAt: '2024-02-01T00:00:00Z',
          updatedAt: '2024-02-02T00:00:00Z',
        },
      ])
    })
  })

  describe('executeWithdrawal', () => {
    beforeEach(() => {
      store.unpaidDebits = [
        {
          id: 1,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 100, name: '株式会社テスト' },
          expectedAmount: 120000,
          actualAmount: 123.9, // 小数点は切り捨て
          categoryId: 5,
          dueDate: '2024-01-15', // 対象（2024-03-01 の1ヶ月前以前）
          reason: '請求書No.123',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
        {
          id: 2,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 101, name: '有限会社テスト' },
          expectedAmount: 50000,
          actualAmount: Number.POSITIVE_INFINITY, // 非有限 -> 0
          categoryId: 6,
          dueDate: '2024-02-10', // 対象
          reason: '請求書No.124',
          createdAt: '2024-02-01T00:00:00Z',
          updatedAt: '2024-02-02T00:00:00Z',
        },
        {
          id: 3,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 102, name: 'テスト商事' },
          expectedAmount: 70000,
          actualAmount: 1111,
          categoryId: 7,
          dueDate: '2024-03-05', // 対象外
          reason: '請求書No.125',
          createdAt: '2024-03-01T00:00:00Z',
          updatedAt: '2024-03-02T00:00:00Z',
        },
      ]
      mockPost.mockResolvedValue({ ok: true })
    })

    it('当月以前（1ヶ月前以前）のみを対象に payload を組み立ててPOSTする', async () => {
      await store.executeWithdrawal({
        orderId: 10,
        withdrawalDate: '2024-03-01',
      })

      expect(mockPost).toHaveBeenCalledWith('/v1/unpaid-debits/pay', {
        order_id: 10,
        unpaid_debits: [
          { unpaid_debit_id: 1, actual_amount: 123 }, // 切り捨て
          { unpaid_debit_id: 2, actual_amount: 0 }, // 非有限 -> 0
        ],
      })
    })

    it('対象が無い場合はPOSTしない', async () => {
      // すべて対象外の月にする
      store.unpaidDebits = [
        {
          id: 99,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 199, name: 'その他' },
          expectedAmount: 1000,
          actualAmount: 500,
          categoryId: 1,
          dueDate: '2024-03-15', // 2024-03 は対象外
          reason: '',
          createdAt: '2024-03-01',
          updatedAt: '2024-03-01',
        },
      ]

      const res = await store.executeWithdrawal({
        orderId: 10,
        withdrawalDate: '2024-03-01',
      })

      expect(mockPost).not.toHaveBeenCalled()
      expect(res).toEqual({})
    })
  })

  describe('updateActualAmount', () => {
    it('指定indexの actualAmount を更新する（範囲チェック込み）', () => {
      store.unpaidDebits = [
        {
          id: 1,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 100, name: '株式会社テスト' },
          expectedAmount: 120000,
          actualAmount: 0,
          categoryId: 5,
          dueDate: '2024-01-15',
          reason: '',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]
      store.updateActualAmount(0, 5000)
      expect(store.unpaidDebits[0].actualAmount).toBe(5000)

      // 範囲外は何もしない
      store.updateActualAmount(2, 9999)
      expect(store.unpaidDebits[0].actualAmount).toBe(5000)
    })
  })

  describe('resetStore', () => {
    it('unpaidDebits をクリアする', () => {
      store.unpaidDebits = [
        {
          id: 1,
          order: { id: 10, code: 'O-001', name: '案件A' },
          payee: { id: 100, name: '株式会社テスト' },
          expectedAmount: 120000,
          actualAmount: 0,
          categoryId: 5,
          dueDate: '2024-01-15',
          reason: '',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]

      store.resetStore()

      expect(store.unpaidDebits).toEqual([])
    })
  })
})
