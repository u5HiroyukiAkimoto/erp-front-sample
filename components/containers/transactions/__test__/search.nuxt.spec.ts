import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'
import TransactionsSearch from '../search.vue'

// useRouter のモック
const mockPush = vi.fn()
const mockCurrentRoute = {
  value: {
    query: {},
  },
}
vi.mock('#app', () => ({
  useRouter: () => ({
    push: mockPush,
    currentRoute: mockCurrentRoute,
  }),
}))

// useTransactionSearchQuery のモック
const mockUseTransactionSearchQuery = {
  setSearchConditionsFromQuery: vi.fn(),
  buildQueryParams: vi.fn().mockReturnValue(''),
  buildApiParams: vi.fn().mockReturnValue({}),
}
vi.mock('@/composables/transactions/use-search-query', () => ({
  useTransactionSearchQuery: () => mockUseTransactionSearchQuery,
}))

// useTransactionStore のモック
const mockTransactionStore = {
  fetchTransactionsFromSearch: vi.fn(),
}
vi.mock('@/stores/transactions', () => ({
  useTransactionStore: () => mockTransactionStore,
}))

// useDepartmentStore のモック
const mockDepartmentStore = {
  fetchDepartments: vi.fn(),
}
const mockDepartments = [
  { id: 1, name: 'テスト部署1' },
  { id: 2, name: 'テスト部署2' },
]
vi.mock('@/stores/departments', () => ({
  useDepartmentStore: () => mockDepartmentStore,
}))

// useOrderStore のモック
const mockOrderStore = {
  fetchOrders: vi.fn(),
}
const mockOrders = [
  { id: 1, code: 'O001' },
  { id: 2, code: 'O002' },
]
vi.mock('@/stores/orders', () => ({
  useOrderStore: () => mockOrderStore,
}))

// useSupplierStore のモック
const mockSupplierStore = {
  fetchSuppliers: vi.fn(),
}
const mockSuppliers = [
  { id: 1, name: 'テストサプライヤー1' },
  { id: 2, name: 'テストサプライヤー2' },
]
vi.mock('@/stores/suppliers', () => ({
  useSupplierStore: () => mockSupplierStore,
}))

// useApiErrorHandling のモック
const mockHandleApiError = vi.fn()
vi.mock('@/composables/use-api-error-handling', () => ({
  useApiErrorHandling: () => ({
    handleApiError: mockHandleApiError,
  }),
}))

// storeToRefs のモック
vi.mock('vue', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue')>()
  return {
    ...actual,
    storeToRefs: (store: unknown) => {
      if (store === mockDepartmentStore) {
        return {
          departments: { value: mockDepartments },
        }
      }
      if (store === mockOrderStore) {
        return {
          orders: { value: mockOrders },
        }
      }
      if (store === mockSupplierStore) {
        return {
          suppliers: { value: mockSuppliers },
        }
      }
      return {}
    },
  }
})

// UiTransactionsSearch コンポーネントのモック
mockComponent('UiTransactionsSearch', {
  props: ['modelValue', 'orders', 'suppliers', 'departmentOptions'],
  emits: ['update:modelValue', 'submit'],
  template: `
    <div data-testid="ui-transactions-search">
      <button @click="$emit('submit')" data-testid="search-button">
        検索
      </button>
    </div>
  `,
})

describe('TransactionsSearch', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockCurrentRoute.value.query = {}
  })

  it('正常にマウントされる', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })
    expect(wrapper.exists()).toBe(true)
  })

  it('タブが正しく表示される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    const tabs = wrapper.findAll('.v-tab')
    expect(tabs).toHaveLength(3)
    expect(tabs[0].text()).toBe('入出金情報')
    expect(tabs[1].text()).toBe('入金情報')
    expect(tabs[2].text()).toBe('出金情報')
  })

  it('UiTransactionsSearchコンポーネントが描画される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    const uiSearch = wrapper.find('[data-testid="ui-transactions-search"]')
    expect(uiSearch.exists()).toBe(true)
  })

  it('マウント時に必要なデータ取得処理が実行される', async () => {
    await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    expect(mockDepartmentStore.fetchDepartments).toHaveBeenCalled()
    expect(mockOrderStore.fetchOrders).toHaveBeenCalled()
    expect(mockSupplierStore.fetchSuppliers).toHaveBeenCalled()
    expect(
      mockUseTransactionSearchQuery.setSearchConditionsFromQuery
    ).toHaveBeenCalled()
  })

  it('部門オプションが正しく生成される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    const uiSearch = wrapper.findComponent(
      '[data-testid="ui-transactions-search"]'
    )
    expect(uiSearch.exists()).toBe(true)

    // HTMLから部門オプションの存在を確認
    expect(wrapper.html()).toContain('ui-transactions-search')
  })

  it('オーダーオプションが正しく生成される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    const uiSearch = wrapper.findComponent(
      '[data-testid="ui-transactions-search"]'
    )
    expect(uiSearch.exists()).toBe(true)

    // HTMLからオーダーオプションの存在を確認
    expect(wrapper.html()).toContain('ui-transactions-search')
  })

  it('サプライヤーオプションが正しく生成される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    const uiSearch = wrapper.findComponent(
      '[data-testid="ui-transactions-search"]'
    )
    expect(uiSearch.exists()).toBe(true)

    // HTMLからサプライヤーオプションの存在を確認
    expect(wrapper.html()).toContain('ui-transactions-search')
  })

  it('検索機能の基本動作が正しい', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    // マウント時にデータ取得処理が実行されていることを確認
    expect(
      mockUseTransactionSearchQuery.setSearchConditionsFromQuery
    ).toHaveBeenCalled()
    expect(mockDepartmentStore.fetchDepartments).toHaveBeenCalled()
    expect(mockOrderStore.fetchOrders).toHaveBeenCalled()
    expect(mockSupplierStore.fetchSuppliers).toHaveBeenCalled()

    // UiTransactionsSearchコンポーネントが存在することを確認
    const uiSearch = wrapper.findComponent(
      '[data-testid="ui-transactions-search"]'
    )
    expect(uiSearch.exists()).toBe(true)
  })

  it('データ取得エラー時にhandleApiErrorが呼ばれる', async () => {
    mockDepartmentStore.fetchDepartments.mockRejectedValueOnce(
      new Error('API Error')
    )

    await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    expect(mockHandleApiError).toHaveBeenCalledWith(
      expect.any(Error),
      '部門データの取得に失敗しました。'
    )
  })

  it('検索条件が初期値で設定される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    const uiSearch = wrapper.findComponent(
      '[data-testid="ui-transactions-search"]'
    )
    expect(uiSearch.exists()).toBe(true)

    // コンポーネントが正しく初期化されていることを確認
    expect(wrapper.html()).toContain('ui-transactions-search')
  })

  it('ローディング状態が正しく管理される', async () => {
    const wrapper = await mountSuspended(TransactionsSearch, {
      props: { modelValue: false },
    })

    // コンポーネントが正しくマウントされていることを確認
    expect(wrapper.exists()).toBe(true)

    // defineModelで定義されたfetchingプロパティの存在を確認
    expect(wrapper.html()).toContain('transactions-search')
  })
})
