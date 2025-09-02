// @noErrors
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'

// route/store mocks are minimal for this component
const reportStore: { sourceRecords: unknown[] } = {
  sourceRecords: [],
}

vi.mock('~/stores/reports/edit', () => ({
  useReportEditStore: () => reportStore,
}))

vi.mock('#imports', () => ({
  storeToRefs: (store: unknown) => {
    if (store === reportStore) {
      return {
        sourceRecords: { value: reportStore.sourceRecords },
      }
    }
    return {}
  },
}))

// Also mock pinia.storeToRefs to mirror behavior
vi.mock('pinia', async (importOriginal) => {
  const actual = await importOriginal<typeof import('pinia')>()
  return {
    ...actual,
    storeToRefs: (store: unknown) => {
      if (store === reportStore) {
        return { sourceRecords: { value: reportStore.sourceRecords } }
      }
      return {}
    },
  }
})

mockComponent('~/components/ui/reports/edit/table.vue', {
  name: 'UiReportsEditTable',
  props: ['records', 'loading'],
  template: `
    <div data-testid="ui-edit-table">
  <span v-for="r in records" :key="r.id">row</span>
    </div>
  `,
})

// Also stub by name to cover auto-import by name
mockComponent('UiReportsEditTable', {
  props: ['records', 'loading'],
  template: `
    <div data-testid="ui-edit-table">
      <span v-for="r in records" :key="r.id">row</span>
    </div>
  `,
})

// SUT（モック定義後に読み込む必要があるためESLint制御）
// eslint-disable-next-line import/first
import TableContainer from '../table.vue'

describe('ContainersReportsEditInspectionTable (container)', () => {
  beforeEach(() => {
    reportStore.sourceRecords = []
  })

  it('sourceRecords が空でもマウントできる', async () => {
    const wrapper = await mountSuspended(TableContainer)
    expect(wrapper.find('[data-testid="ui-edit-table"]').exists()).toBe(true)
  })

  it('sourceRecords を records として子に渡す', async () => {
    reportStore.sourceRecords = [{ id: 1 }, { id: 2 }]
    const wrapper = await mountSuspended(TableContainer)
    expect(wrapper.findAll('[data-testid="ui-edit-table"] span').length).toBe(2)
  })
})
