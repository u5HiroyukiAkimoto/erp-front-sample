import { mount } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Component from '@/components/ui/transactions/csv/upload.vue'
import type { ParseLocalConfig, ParseResult } from 'papaparse'

// 型安全なモック実装
const mockPapa = {
  parse: vi.fn((file: File, opts?: ParseLocalConfig) => {
    if (opts?.complete) {
      const result: ParseResult<Record<string, unknown>> = {
        data: [{ department: '営業1課' }],
        errors: [],
        meta: {
          delimiter: ',',
          linebreak: '\n',
          aborted: false,
          truncated: false,
          cursor: 0,
        },
      }
      opts.complete(result, undefined)
    }
  }),
}
vi.mock('papaparse', () => ({ default: mockPapa }))

const mockCsvStore = { setItems: vi.fn() }
vi.mock('@/stores/transactions/csv', () => ({
  useTransactionsCsvStore: () => mockCsvStore,
}))

const mockSnackbar = { showSuccess: vi.fn(), showError: vi.fn() }
vi.mock('@/stores/snackbar', () => ({
  useSnackbarStore: () => mockSnackbar,
}))

const mockJob = { addJob: vi.fn() }
vi.mock('@/stores/job', () => ({
  useJobStore: () => mockJob,
}))

const mockApi = {
  getUploadUrl: vi
    .fn()
    .mockResolvedValue({ url: 'http://fake-url', jobId: 'job123' }),
}
vi.mock('@/composables/use-credit-csv-api-store', () => ({
  useCreditCsvApiStore: () => mockApi,
}))

const mockErr = { handleApiError: vi.fn() }
vi.mock('@/composables/use-api-error-handling', () => ({
  useApiErrorHandling: () => mockErr,
}))

const mockPoll = { startCreditJobPolling: vi.fn() }
vi.mock('@/composables/use-credit-csv-polling', () => ({
  useCreditCsvPolling: () => mockPoll,
}))

// fetch モック
global.fetch = vi.fn().mockResolvedValue({ ok: true })

beforeEach(() => {
  vi.clearAllMocks()
})

describe('Upload.vue', () => {
  it('コンポーネントが正しくマウントされること', () => {
    const wrapper = mount(Component, {
      global: {
        stubs: {
          'ui-transactions-csv-upload': true,
          VDialog: true,
          VCard: true,
          VBtn: true,
          VTabs: true,
          VTab: true,
          VTabsWindow: true,
          VTabsWindowItem: true,
        },
      },
    })
    expect(wrapper.exists()).toBe(true)
  })
})
