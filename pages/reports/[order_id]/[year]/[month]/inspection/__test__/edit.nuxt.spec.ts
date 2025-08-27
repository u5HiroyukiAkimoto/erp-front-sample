// @noErrors
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'

// ---------- Mocks ----------
// route params/meta
type RouteParams = { year: string; month: string; order_id: string }
let routeParams: RouteParams = { year: '2025', month: '08', order_id: '42' }
let routeMeta: Record<string, unknown> = {}

vi.mock('#app', () => ({
  useRoute: () => ({
    params: routeParams,
    meta: routeMeta,
  }),
}))

// Nuxt auto-imports mock (#imports)
vi.mock('#imports', () => ({
  storeToRefs: (store: {
    sourceRecords: unknown[]
    processedRecords: unknown[]
  }) => ({
    sourceRecords: { value: store.sourceRecords },
    processedRecords: { value: store.processedRecords },
  }),
  useReportEditStore: () => mockReportEditStore,
  useInspectionEditStore: () => ({
    resetStore: resetInspectionMock,
    setInspection: setInspectionMock,
  }),
  useSnackbarStore: () => ({ showError: showErrorMock }),
  useRoute: () => ({ params: routeParams, meta: routeMeta }),
}))

// pinia: storeToRefs を上書き（本テスト用に簡易実装）
vi.mock('pinia', async (importOriginal) => {
  const actual = await importOriginal<typeof import('pinia')>()
  return {
    ...actual,
    storeToRefs: (store: {
      sourceRecords: unknown[]
      processedRecords: unknown[]
    }) => ({
      sourceRecords: { value: store.sourceRecords },
      processedRecords: { value: store.processedRecords },
    }),
  }
})

// composables
const useYearMonthRedirectMock = vi.fn()
vi.mock('~/composables/reports/use-date-validation', () => ({
  useYearMonthRedirect: (...args: unknown[]) =>
    useYearMonthRedirectMock(...args),
}))

const redirectIfNotCurrentMonthMock = vi.fn()
vi.mock('~/composables/reports/use-current-month-validation', () => ({
  useCurrentMonthValidation: () => ({
    redirectIfNotCurrentMonth: (...args: unknown[]) =>
      redirectIfNotCurrentMonthMock(...args),
  }),
}))

// stores
const resetInspectionMock = vi.fn()
const setInspectionMock = vi.fn()
vi.mock('~/stores/reports/edit/inspection/edit', () => ({
  useInspectionEditStore: () => ({
    resetStore: resetInspectionMock,
    setInspection: setInspectionMock,
  }),
}))

const fetchConstructionFinancialMock = vi.fn()
const mockReportEditStore: {
  sourceRecords: unknown[]
  processedRecords: unknown[]
  fetchConstructionFinancial: typeof fetchConstructionFinancialMock
} = {
  sourceRecords: [],
  processedRecords: [],
  fetchConstructionFinancial: fetchConstructionFinancialMock,
}
vi.mock('~/stores/reports/edit', () => ({
  useReportEditStore: () => mockReportEditStore,
}))

const showErrorMock = vi.fn()
vi.mock('~/stores/snackbar', () => ({
  useSnackbarStore: () => ({
    showError: showErrorMock,
  }),
}))

// note: storeToRefs は #imports をモック

// Child components
mockComponent('~/components/containers/reports/edit/inspection/table.vue', {
  name: 'ContainersReportsEditInspectionTable',
  props: ['loading'],
  template: '<div data-testid="inspection-table" />',
})

mockComponent('~/components/containers/reports/edit/inspection/form.vue', {
  name: 'ContainersReportsEditInspectionForm',
  props: ['loading'],
  template: '<div data-testid="inspection-form" />',
})

// SUT import (mocks must be defined first)
// eslint-disable-next-line import/first
import EditPage from '~/pages/reports/[order_id]/[year]/[month]/inspection/edit.vue'

// ---------- Tests ----------
describe('pages/reports/[order_id]/[year]/[month]/inspection/edit', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    routeParams = { year: '2025', month: '08', order_id: '42' }
    routeMeta = {}

    mockReportEditStore.sourceRecords = [{ orderId: 123 }]
    mockReportEditStore.processedRecords = []

    fetchConstructionFinancialMock.mockResolvedValue(undefined)
    redirectIfNotCurrentMonthMock.mockReturnValue(false)
  })

  it('初期表示: セクションと子コンポーネントを描画し、データ取得を実行する', async () => {
    const wrapper = await mountSuspended(EditPage)

    // 表示確認
    expect(wrapper.text()).toContain('仕掛処理')
    expect(wrapper.find('[data-testid="inspection-table"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="inspection-form"]').exists()).toBe(true)

    // composable 呼び出し
    expect(useYearMonthRedirectMock).toHaveBeenCalled()
    const [, , pathArg] = useYearMonthRedirectMock.mock.calls[0]
    expect(String(pathArg)).toContain('/inspection/edit')

    // onMounted 動作
    expect(redirectIfNotCurrentMonthMock).toHaveBeenCalled()
    expect(resetInspectionMock).toHaveBeenCalledTimes(1)
    expect(fetchConstructionFinancialMock).toHaveBeenCalled()

    // パンくず設定（meta への代入は環境差で変わるため厳密検証は省略）
  })

  it('当月でない場合はリダイレクトしてデータ取得しない', async () => {
    redirectIfNotCurrentMonthMock.mockReturnValue(true)

    await mountSuspended(EditPage)

    expect(fetchConstructionFinancialMock).not.toHaveBeenCalled()
    expect(resetInspectionMock).not.toHaveBeenCalled()
    expect(setInspectionMock).not.toHaveBeenCalled()
    expect(routeMeta.breadcrumbs).toBeUndefined()
  })

  it('processedRecords が存在すれば setInspection が呼ばれる', async () => {
    const processed = [{ id: 99 }]
    mockReportEditStore.processedRecords = processed

    await mountSuspended(EditPage)

    expect(setInspectionMock).toHaveBeenCalledWith(processed[0])
  })

  it('データ取得に失敗した場合、エラースナックバーを表示する', async () => {
    const error = new Error('fetch failed')
    fetchConstructionFinancialMock.mockRejectedValueOnce(error)

    // console.error 抑制
    vi.spyOn(console, 'error').mockImplementation(() => {})

    await mountSuspended(EditPage)

    expect(showErrorMock).toHaveBeenCalledWith(
      'データの取得に失敗しました',
      5000
    )
  })
})
