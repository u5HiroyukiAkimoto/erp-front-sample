// @noErrors
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'

const isCurrentMonthMock = vi.fn()

let routeParams: { order_id: string; year: string; month: string }

const reportStore: {
  sourceRecords: Array<Record<string, unknown>>
  hasSourceRecords: boolean
  hasCompletedSourceRecords: boolean
  hasProcessedRecords: boolean
} = {
  sourceRecords: [],
  hasSourceRecords: false,
  hasCompletedSourceRecords: false,
  hasProcessedRecords: false,
}

vi.mock('~/stores/reports/edit', () => ({
  useReportEditStore: () => reportStore,
}))

vi.mock('~/composables/reports/use-current-month-validation', () => ({
  useCurrentMonthValidation: () => ({
    isCurrentMonth: isCurrentMonthMock,
  }),
}))

vi.mock('#app', () => ({
  useRoute: () => ({ params: routeParams }),
}))

vi.mock('nuxt/app', () => ({
  useRoute: () => ({ params: routeParams }),
}))

vi.mock('#imports', () => ({
  storeToRefs: (store: unknown) => {
    if (store === reportStore) {
      return {
        sourceRecords: { value: reportStore.sourceRecords },
        hasSourceRecords: { value: reportStore.hasSourceRecords },
        hasCompletedSourceRecords: {
          value: reportStore.hasCompletedSourceRecords,
        },
        hasProcessedRecords: { value: reportStore.hasProcessedRecords },
      }
    }
    return {}
  },
  useRoute: () => ({ params: routeParams }),
  useCurrentMonthValidation: () => ({
    isCurrentMonth: isCurrentMonthMock,
  }),
}))

vi.mock('pinia', async (importOriginal) => {
  const actual = await importOriginal<typeof import('pinia')>()
  return {
    ...actual,
    storeToRefs: (store: unknown) => {
      if (store === reportStore) {
        return {
          sourceRecords: { value: reportStore.sourceRecords },
          hasSourceRecords: { value: reportStore.hasSourceRecords },
          hasCompletedSourceRecords: {
            value: reportStore.hasCompletedSourceRecords,
          },
          hasProcessedRecords: { value: reportStore.hasProcessedRecords },
        }
      }
      return {}
    },
  }
})

mockComponent('~/components/ui/reports/edit/process-buttons.vue', {
  name: 'UiReportsEditProcessButtons',
  props: [
    'inspectionTo',
    'unpaidTo',
    'disabledInspection',
    'disabledUnpaid',
    'showTooltipInspection',
    'tooltipTextInspection',
    'showTooltipUnpaid',
    'tooltipTextUnpaid',
  ],
  template: `
    <div
      data-testid="process-buttons"
      :data-disabled-inspection="String(disabledInspection)"
      :data-tooltip-text-inspection="tooltipTextInspection || ''"
      :data-show-tooltip-inspection="String(showTooltipInspection)"
    >
      <slot />
    </div>
  `,
})

mockComponent('UiReportsEditProcessButtons', {
  props: [
    'inspectionTo',
    'unpaidTo',
    'disabledInspection',
    'disabledUnpaid',
    'showTooltipInspection',
    'tooltipTextInspection',
    'showTooltipUnpaid',
    'tooltipTextUnpaid',
  ],
  template: `
    <div
      data-testid="process-buttons"
      :data-disabled-inspection="String(disabledInspection)"
      :data-tooltip-text-inspection="tooltipTextInspection || ''"
      :data-show-tooltip-inspection="String(showTooltipInspection)"
    >
      <slot />
    </div>
  `,
})

const loadSut = async () => (await import('../process-buttons.vue')).default

describe('ContainersReportsEditProcessButtons', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    routeParams = { order_id: '10', year: '2025', month: '08' }
    reportStore.sourceRecords = []
    reportStore.hasSourceRecords = false
    reportStore.hasCompletedSourceRecords = false
    reportStore.hasProcessedRecords = false
    isCurrentMonthMock.mockReturnValue(true)
  })

  it('売上と費用が揃っている場合は仕掛処理ボタンが有効になる', async () => {
    reportStore.sourceRecords = [
      {
        salesAmount: 1000,
        outsourcingCumulative: 500,
        materialCumulative: 800,
      },
    ]
    reportStore.hasSourceRecords = true

    const ProcessButtons = await loadSut()
    const wrapper = await mountSuspended(ProcessButtons)

    const process = wrapper.find('[data-testid="process-buttons"]')
    expect(process.attributes('data-disabled-inspection')).toBe('false')
    expect(process.attributes('data-tooltip-text-inspection')).toBe('')
  })

  it('売上がない場合は仕掛処理ボタンが無効になり、理由を表示する', async () => {
    reportStore.sourceRecords = [
      {
        salesAmount: 0,
        outsourcingCumulative: 500,
        materialCumulative: 800,
      },
    ]
    reportStore.hasSourceRecords = true

    const ProcessButtons = await loadSut()
    const wrapper = await mountSuspended(ProcessButtons)

    const process = wrapper.find('[data-testid="process-buttons"]')
    expect(process.attributes('data-disabled-inspection')).toBe('true')
    expect(process.attributes('data-show-tooltip-inspection')).toBe('true')
    expect(process.attributes('data-tooltip-text-inspection')).toContain(
      '売上が発生していないため、仕掛処理はできません。'
    )
  })

  it('外注費または材料費の累計がない場合は仕掛処理ボタンが無効になり、理由を表示する', async () => {
    reportStore.sourceRecords = [
      {
        salesAmount: 1000,
        outsourcingCumulative: 0,
        materialCumulative: 800,
      },
    ]
    reportStore.hasSourceRecords = true

    const ProcessButtons = await loadSut()
    const wrapper = await mountSuspended(ProcessButtons)

    const process = wrapper.find('[data-testid="process-buttons"]')
    expect(process.attributes('data-disabled-inspection')).toBe('true')
    expect(process.attributes('data-show-tooltip-inspection')).toBe('true')
    expect(process.attributes('data-tooltip-text-inspection')).toContain(
      '外注費および材料費の累計が発生していないため、仕掛処理はできません。'
    )
  })
})
