// @noErrors
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'

// ---------- shared spies/mocks ----------
const navigateToMock = vi.fn()
const showSuccessMock = vi.fn()
const showErrorMock = vi.fn()

const createInspectionMock = vi.fn()
const updateInspectionMock = vi.fn()

// Ensure any auto-imported navigateTo resolves to our mock
vi.stubGlobal('navigateTo', navigateToMock)

// route params
let routeParams: { year: string; month: string; order_id: string }

// report store data
const reportStore: { sourceRecords: unknown[]; processedRecords: unknown[] } = {
  sourceRecords: [],
  processedRecords: [],
}

// inspection store data
const inspectionStore = {
  inspection: {},
  createInspection: createInspectionMock,
  updateInspection: updateInspectionMock,
}

vi.mock('#app', () => ({
  useRoute: () => ({ params: routeParams }),
  navigateTo: (...args: unknown[]) => navigateToMock(...(args as [string])),
}))

// Cover possible import path
vi.mock('nuxt/app', () => ({
  useRoute: () => ({ params: routeParams }),
  navigateTo: (...args: unknown[]) => navigateToMock(...(args as [string])),
}))

// Mock real store modules to avoid hitting actual implementations
vi.mock('~/stores/reports/edit/inspection/edit', () => ({
  useInspectionEditStore: () => inspectionStore,
}))

vi.mock('~/stores/reports/edit', () => ({
  useReportEditStore: () => reportStore,
}))

vi.mock('~/stores/snackbar', () => ({
  useSnackbarStore: () => ({
    showSuccess: showSuccessMock,
    showError: showErrorMock,
  }),
}))

vi.mock('#imports', () => ({
  storeToRefs: (store: unknown) => {
    if (store === reportStore) {
      return {
        sourceRecords: { value: reportStore.sourceRecords },
        processedRecords: { value: reportStore.processedRecords },
      }
    }
    if (store === inspectionStore) {
      return { inspection: { value: inspectionStore.inspection } }
    }
    return {}
  },
  useRoute: () => ({ params: routeParams }),
  navigateTo: (...args: unknown[]) => navigateToMock(...(args as [string])),
}))

// Also mock pinia.storeToRefs to work with our plain objects
vi.mock('pinia', async (importOriginal) => {
  const actual = await importOriginal<typeof import('pinia')>()
  return {
    ...actual,
    storeToRefs: (store: unknown) => {
      if (store === reportStore) {
        return {
          sourceRecords: { value: reportStore.sourceRecords },
          processedRecords: { value: reportStore.processedRecords },
        }
      }
      if (store === inspectionStore) {
        return { inspection: { value: inspectionStore.inspection } }
      }
      return {}
    },
  }
})

// Child component stub for UI form
mockComponent('~/components/ui/reports/edit/inspection/form.vue', {
  name: 'UiReportsEditInspectionForm',
  props: ['items', 'currentValues', 'isLoading', 'isEdit'],
  emits: ['save', 'cancel'],
  template: `
    <div data-testid="ui-inspection-form" :data-is-edit="String(isEdit)">
      <button data-testid="save" @click="$emit('save')">save</button>
      <button data-testid="cancel" @click="$emit('cancel')">cancel</button>
    </div>
  `,
})

// Also stub by component name, in case auto-import resolves by name
mockComponent('UiReportsEditInspectionForm', {
  props: ['items', 'currentValues', 'isLoading', 'isEdit'],
  emits: ['save', 'cancel'],
  template: `
    <div data-testid="ui-inspection-form" :data-is-edit="String(isEdit)">
      <button data-testid="save" @click="$emit('save')">save</button>
      <button data-testid="cancel" @click="$emit('cancel')">cancel</button>
    </div>
  `,
})

// SUT は各テスト内で遅延読み込みする（routeParams 初期化後に評価させるため）
const loadSut = async () => (await import('../form.vue')).default

describe('ContainersReportsEditInspectionForm (container)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    routeParams = { year: '2025', month: '08', order_id: '42' }
    reportStore.sourceRecords = []
    reportStore.processedRecords = []
    inspectionStore.inspection = {}
    createInspectionMock.mockResolvedValue(undefined)
    updateInspectionMock.mockResolvedValue(undefined)
  })

  it('新規作成フロー: processedRecords が空の場合は createInspection が呼ばれる', async () => {
    const FormContainer = await loadSut()
    const wrapper = await mountSuspended(FormContainer)

    await wrapper.find('[data-testid="save"]').trigger('click')
    await Promise.resolve()

    expect(createInspectionMock).toHaveBeenCalledTimes(1)
    expect(showSuccessMock).toHaveBeenCalled()
  })

  it('更新フロー: processedRecords が存在する場合は updateInspection が呼ばれる', async () => {
    reportStore.sourceRecords = [{ id: 11, isDone: false }]
    reportStore.processedRecords = [{ id: 22 }]

    const FormContainer = await loadSut()
    const wrapper = await mountSuspended(FormContainer)

    await wrapper.find('[data-testid="save"]').trigger('click')
    await Promise.resolve()

    expect(updateInspectionMock).toHaveBeenCalledWith(11, 22)
    expect(showSuccessMock).toHaveBeenCalled()
  })

  it('キャンセルで一覧へ戻る', async () => {
    const FormContainer = await loadSut()
    const wrapper = await mountSuspended(FormContainer)

    await wrapper.find('[data-testid="cancel"]').trigger('click')
    await Promise.resolve()

    expect(createInspectionMock).not.toHaveBeenCalled()
    expect(updateInspectionMock).not.toHaveBeenCalled()
  })

  it('isEdit の判定が子コンポーネントに渡る（false -> true）', async () => {
    // false ケース（デフォルト: sourceRecords 空）
    const FormContainer1 = await loadSut()
    const wrapper1 = await mountSuspended(FormContainer1)
    expect(
      wrapper1
        .find('[data-testid="ui-inspection-form"]')
        .attributes('data-is-edit')
    ).toBe('false')

    // true ケース（isDone === false）
    reportStore.sourceRecords = [{ id: 1, isDone: false }]
    const FormContainer2 = await loadSut()
    const wrapper2 = await mountSuspended(FormContainer2)
    expect(
      wrapper2
        .find('[data-testid="ui-inspection-form"]')
        .attributes('data-is-edit')
    ).toBe('true')
  })
})
