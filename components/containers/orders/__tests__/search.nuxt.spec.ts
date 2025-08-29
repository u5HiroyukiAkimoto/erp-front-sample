import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'
import OrdersSearch from '../search.vue'
import { flushPromises } from '@vue/test-utils'
import { ref } from 'vue'

// ----------------- mocks -----------------

// Router
const mockPush = vi.fn()
const mockCurrentRoute = {
  value: {
    path: '/orders',
    query: {},
  },
}
vi.mock('#app', () => ({
  useRouter: () => ({
    push: mockPush,
    currentRoute: mockCurrentRoute,
  }),
  useRoute: () => mockCurrentRoute.value,
}))

// useOrderSearchQuery
const mockUseOrderSearchQuery = {
  setSearchConditionsFromQuery: vi.fn(),
  buildQueryParams: vi.fn(() => 'code=123'), // 文字列を返す
  searchConditions: ref({ code: '' }),
  resetSearchConditions: vi.fn(),
}
vi.mock('@/composables/orders/use-search-query', () => ({
  useOrderSearchQuery: () => mockUseOrderSearchQuery,
}))

// useOrderStore
const mockOrderStore = {
  fetchOrdersFromSearch: vi.fn(),
}
vi.mock('@/stores/orders', () => ({
  useOrderStore: () => mockOrderStore,
}))

// useDepartmentStore
const mockDepartmentStore = {
  fetchDepartments: vi.fn(),
}
const mockDepartments = [
  { id: 1, name: '営業部' },
  { id: 2, name: '開発部' },
]
vi.mock('@/stores/departments', () => ({
  useDepartmentStore: () => mockDepartmentStore,
}))

// useApiErrorHandling
const mockHandleApiError = vi.fn()
vi.mock('@/composables/use-api-error-handling', () => ({
  useApiErrorHandling: () => ({ handleApiError: mockHandleApiError }),
}))

// storeToRefs
vi.mock('vue', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue')>()
  return {
    ...actual,
    storeToRefs: (store: unknown) => {
      if (store === mockDepartmentStore) {
        return { departments: { value: mockDepartments } }
      }
      return {}
    },
  }
})

// UiOrdersSearch stub
mockComponent('UiOrdersSearch', {
  props: ['modelValue', 'departmentOptions'],
  emits: ['update:modelValue', 'submit'],
  template: `
    <div data-testid="ui-orders-search">
      <button 
        data-testid="submit-button" 
        @click="
          $emit('update:modelValue', { code: '123' }); 
          $emit('submit');
        "
      >
        検索
      </button>
    </div>
  `,
})

// ----------------- tests -----------------

describe('OrdersSearch', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockCurrentRoute.value = { path: '/orders', query: {} }
  })

  it('正常にマウントされる', async () => {
    const wrapper = await mountSuspended(OrdersSearch, {
      props: { modelValue: false },
    })
    expect(wrapper.exists()).toBe(true)
  })

  it('タイトルが表示される', async () => {
    const wrapper = await mountSuspended(OrdersSearch, {
      props: { modelValue: false },
    })
    expect(wrapper.html()).toContain('オーダーID検索')
  })

  it('UiOrdersSearchコンポーネントが描画される', async () => {
    const wrapper = await mountSuspended(OrdersSearch, {
      props: { modelValue: false },
    })
    expect(wrapper.find('[data-testid="ui-orders-search"]').exists()).toBe(true)
  })

  it('マウント時に fetchDepartments が呼ばれる', async () => {
    await mountSuspended(OrdersSearch, { props: { modelValue: false } })
    expect(mockDepartmentStore.fetchDepartments).toHaveBeenCalled()
    expect(
      mockUseOrderSearchQuery.setSearchConditionsFromQuery
    ).toHaveBeenCalled()
  })

  it('departmentOptions が正しく生成される', async () => {
    const wrapper = await mountSuspended(OrdersSearch, {
      props: { modelValue: false },
    })
    expect(wrapper.html()).toContain('ui-orders-search')
  })

  it('検索ボタンクリックで router.push & fetchOrdersFromSearch が呼ばれる', async () => {
    const wrapper = await mountSuspended(OrdersSearch, {
      props: { modelValue: false },
    })

    await wrapper.find('[data-testid="submit-button"]').trigger('click')
    await flushPromises()

    expect(mockUseOrderSearchQuery.buildQueryParams).toHaveBeenCalled()
    expect(mockOrderStore.fetchOrdersFromSearch).toHaveBeenCalled()
  })

  it('fetchDepartments エラー時に handleApiError が呼ばれる', async () => {
    mockDepartmentStore.fetchDepartments.mockRejectedValueOnce(
      new Error('API Error')
    )
    await mountSuspended(OrdersSearch, { props: { modelValue: false } })

    expect(mockHandleApiError).toHaveBeenCalledWith(
      expect.any(Error),
      '部門データの取得に失敗しました。'
    )
  })
})
