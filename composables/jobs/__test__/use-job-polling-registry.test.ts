import { describe, it, expect, vi, beforeEach } from 'vitest'

// Hoisted spy so the factory can reference it safely
const { startSpy } = vi.hoisted(() => ({ startSpy: vi.fn() }))

// Stub nextTick to resolve immediately
vi.stubGlobal('nextTick', () => Promise.resolve())
// Avoid real store/global polling
vi.stubGlobal('useJobStore', () => ({
  startGlobalPolling: vi.fn(),
  stopGlobalPolling: vi.fn(),
}))

describe('composables/jobs/use-job-polling-registry', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('INVENTORY_CSV: useInventoryCsvPolling.startInventoryJobPolling を呼び出す', async () => {
    vi.mock('~/composables/polling/use-inventory-csv-polling', () => ({
      useInventoryCsvPolling: () => ({ startInventoryJobPolling: startSpy }),
    }))
    const { useJobPollingRegistry } = await import(
      '../use-job-polling-registry'
    )
    const { startPollingByJobType } = useJobPollingRegistry()
    await startPollingByJobType('INVENTORY_CSV', 'job-1')

    expect(startSpy).toHaveBeenCalledWith('job-1')
  })

  it('未対応タイプ: console.warn が呼ばれる', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { useJobPollingRegistry } = await import(
      '../use-job-polling-registry'
    )
    const { startPollingByJobType } = useJobPollingRegistry()
    await startPollingByJobType('OTHER', 'job-2')

    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })
})
