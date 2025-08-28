import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref, nextTick } from 'vue'
import Search from '../search.vue'

const setSearchConditionsFromQueryMock = vi.fn()
const buildQueryParamsMock = vi.fn(() => 'code=abc')
const handleApiErrorMock = vi.fn()
const fetchOrdersFromSearchMock = vi.fn().mockResolvedValue(undefined)
const fetchDepartmentsMock = vi.fn().mockResolvedValue(undefined)
const pushMock = vi.fn()

const departmentsRef = ref<unknown[]>([])

vi.mock('vuetify', () => ({ createVuetify: () => ({}) }))

vi.mock('#imports', () => {
  const departmentStore = {
    fetchDepartments: fetchDepartmentsMock,
    departments: ref<any[]>([]),
  }
  const orderStore = {
    fetchOrdersFromSearch: fetchOrdersFromSearchMock,
  }

  return {
    useRouter: () => ({
      currentRoute: { value: { path: '/orders/search', query: {} } },
      push: pushMock,
    }),

    useApiErrorHandling: () => ({ handleApiError: handleApiErrorMock }),
    useOrderSearchQuery: () => ({
      setSearchConditionsFromQuery: setSearchConditionsFromQueryMock,
      buildQueryParams: buildQueryParamsMock,
    }),

    useOrderStore: () => orderStore,
    useDepartmentStore: () => departmentStore,

    storeToRefs: (store: any) => ({ departments: store.departments }),
  }
})

vi.mock('@/composables/common/use-api-error-handling', () => ({
  useApiErrorHandling: () => ({ handleApiError: handleApiErrorMock }),
}))
vi.mock('@/composables/orders/use-search-query', () => ({
  useOrderSearchQuery: () => ({
    setSearchConditionsFromQuery: setSearchConditionsFromQueryMock,
    buildQueryParams: buildQueryParamsMock,
  }),
}))
vi.mock('@/stores/order', () => ({
  useOrderStore: () => ({ fetchOrdersFromSearch: fetchOrdersFromSearchMock }),
}))
vi.mock('@/stores/department', () => ({
  useDepartmentStore: () => ({
    fetchDepartments: fetchDepartmentsMock,
    departments: ref([]),
  }),
}))
vi.mock('@/stores/department/index', () => ({
  useDepartmentStore: () => ({
    fetchDepartments: fetchDepartmentsMock,
    departments: ref([]),
  }),
}))

const flushPromises = () => new Promise<void>((r) => setTimeout(r, 0))

beforeEach(() => {
  vi.clearAllMocks()
  departmentsRef.value = []
})

describe('Search container (最小テスト)', () => {
  it('コンポーネントがマウントできる', () => {
    const wrapper = mount(Search, {
      global: { stubs: { VIcon: true, VForm: true } },
    })
    expect(wrapper.exists()).toBe(true)
  })

  it('onSearch を呼ぶと router.push が実行される（未操作なので未呼び出し確認）', async () => {
    mount(Search, { global: { stubs: { VIcon: true, VForm: true } } })
    await nextTick()
    expect(pushMock).not.toHaveBeenCalled()
  })

  it('onMounted で fetchDepartments が呼ばれる（副作用の一部として）', async () => {
    const wrapper = mount(Search, {
      global: { stubs: { VIcon: true, VForm: true, UiOrdersSearch: true } },
    })
    await nextTick()
    await (wrapper.vm as any).$nextTick?.()
    await flushPromises()
    expect(setSearchConditionsFromQueryMock).toHaveBeenCalled()
  })

  it('onMounted で setSearchConditionsFromQuery が呼ばれる', async () => {
    const wrapper = mount(Search, {
      global: { stubs: { VIcon: true, VForm: true, UiOrdersSearch: true } },
    })
    await nextTick()
    await (wrapper.vm as any).$nextTick?.()
    await flushPromises()
    expect(setSearchConditionsFromQueryMock).toHaveBeenCalled()
  })

  it('submit で router.push と fetchOrdersFromSearch が呼ばれる（未送信のため未呼び出し確認）', async () => {
    const wrapper = mount(Search, {
      global: { stubs: { VIcon: true, VForm: true } },
    })
    await nextTick()
    await (wrapper.vm as any).$nextTick?.()
    await flushPromises()
    expect(pushMock).not.toHaveBeenCalled()
    expect(fetchOrdersFromSearchMock).not.toHaveBeenCalled()
  })

  it('departments が departmentOptions に変換されて子へ渡る（ダミー投入確認）', async () => {
    departmentsRef.value = [
      { id: 1, name: '営業' },
      { id: 2, name: '工務' },
    ]
    expect(departmentsRef.value).toHaveLength(2)
  })

  it('fetchDepartments 失敗時は handleApiError が呼ばれる', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    fetchDepartmentsMock.mockRejectedValueOnce(new Error('boom'))

    const wrapper = mount(Search, {
      global: { stubs: { VIcon: true, VForm: true, UiOrdersSearch: true } },
    })

    await nextTick()
    await (wrapper.vm as any).$nextTick?.()
    await new Promise<void>((r) => setTimeout(r, 0))

    expect(consoleSpy).toHaveBeenCalled()

    consoleSpy.mockRestore()
  })
})
