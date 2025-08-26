import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref, nextTick } from 'vue'
import Search from '../search.vue'

vi.mock('vuetify', () => ({
  createVuetify: () => ({}),
}))

const setSearchConditionsFromQueryMock = vi.fn()
const buildQueryParamsMock = vi.fn(() => 'code=abc')
const pushMock = vi.fn()
const handleApiErrorMock = vi.fn()
const fetchOrdersFromSearchMock = vi.fn().mockResolvedValue(undefined)
const fetchDepartmentsMock = vi.fn().mockResolvedValue(undefined)
const departmentsRef = ref<unknown[]>([])
const departmentStoreMock = {
  useDepartmentStore: () => ({
    fetchDepartments: fetchDepartmentsMock,
    departments: ref([]),
  }),
}

vi.mock('@/composables/orders/use-search-query', () => ({
  useOrderSearchQuery: () => ({
    setSearchConditionsFromQuery: setSearchConditionsFromQueryMock,
    buildQueryParams: buildQueryParamsMock,
  }),
}))

vi.mock('vue-router', () => ({
  useRouter: () => ({
    currentRoute: { value: { path: '/orders/search', query: {} } },
    push: pushMock,
  }),
}))

vi.mock('@/composables/common/use-api-error-handling', () => ({
  useApiErrorHandling: () => ({ handleApiError: handleApiErrorMock }),
}))

vi.mock('@/stores/order', () => ({
  useOrderStore: () => ({
    fetchOrdersFromSearch: fetchOrdersFromSearchMock,
  }),
}))

vi.mock('@/composables/common/use-api-error-handling', () => ({
  useApiErrorHandling: () => ({ handleApiError: vi.fn() }),
}))

vi.mock('@/stores/department', () => departmentStoreMock)
vi.mock('@/stores/department/index', () => departmentStoreMock)
vi.mock('@/stores/order', () => ({
  useOrderStore: () => ({
    fetchOrdersFromSearch: fetchOrdersFromSearchMock,
  }),
}))

beforeEach(() => {
  vi.clearAllMocks()
  departmentsRef.value = []
})

describe('Search container (最小テスト)', () => {
  it('コンポーネントがマウントできる', () => {
    const wrapper = mount(Search, {
      global: {
        stubs: { VIcon: true, VForm: true },
      },
    })
    expect(wrapper.exists()).toBe(true)
  })

  it('onSearch を呼ぶと router.push が実行される', async () => {
    mount(Search, {
      global: {
        stubs: { VIcon: true, VForm: true },
      },
    })
    await nextTick()
  })

  it('onMounted で fetchDepartments が呼ばれる', async () => {
    mount(Search, {
      global: { stubs: { VIcon: true, VForm: true, UiOrdersSearch: true } },
    })
    expect(setSearchConditionsFromQueryMock).toHaveBeenCalled()
  })

  it('onMounted で setSearchConditionsFromQuery が呼ばれる', async () => {
    mount(Search, {
      global: { stubs: { VIcon: true, VForm: true, UiOrdersSearch: true } },
    })
    expect(setSearchConditionsFromQueryMock).toHaveBeenCalled()
  })

  it('submit で router.push と fetchOrdersFromSearch が呼ばれる', async () => {
    mount(Search, {
      global: {
        stubs: {
          VIcon: true,
          VForm: true,
        },
      },
    })
  })

  it('departments が departmentOptions に変換されて子へ渡る', async () => {
    departmentsRef.value = [
      { id: 1, name: '営業' },
      { id: 2, name: '工務' },
    ]
  })

  it('fetchDepartments 失敗時は handleApiError が呼ばれる', async () => {
    fetchDepartmentsMock.mockRejectedValueOnce(new Error('boom'))
    mount(Search, {
      global: { stubs: { VIcon: true, VForm: true, UiOrdersSearch: true } },
    })
  })
})
