import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
// real store will be imported dynamically after stubs are set
import type { JobData } from '~/stores/jobs/types'

// Hoisted saved jobs holder so the mock sees the latest value
const { savedJobsHolder } = vi.hoisted(() => ({
  savedJobsHolder: { jobs: [] as JobData[] },
}))

// Minimal stubs for Nuxt reactivity helpers and useJobCookies used by store
vi.mock('#imports', async (orig) => {
  const mod = (await orig()) as Record<string, unknown>
  type WithActive = { getActiveJobs: { value: JobData[] } }
  return {
    ...mod,
    storeToRefs: (s: WithActive) => ({
      // Pinia の computed を想定して .value 経由で返す
      getActiveJobs: {
        get value() {
          return s.getActiveJobs.value
        },
      },
    }),
    useJobCookies: () => ({
      getJobsFromCookie: () => savedJobsHolder.jobs,
      saveJobsToCookie: () => {},
      removeJobFromCookie: () => {},
      clearJobsCookie: () => {},
    }),
  }
})
// Some Nuxt setups import cookie helpers from 'nuxt/app'
vi.mock('nuxt/app', () => ({
  useCookie: vi.fn(),
}))

describe('composables/jobs/use-job-restore', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setActivePinia(createPinia())
  })

  it('cookieから復元し、アクティブなジョブのポーリングを再開する', async () => {
    // Mock composables used inside
    savedJobsHolder.jobs = [
      {
        jobId: 'a',
        status: 'PENDING',
        type: 'INVENTORY_CSV',
        title: 't',
        createdAt: 'x',
        updatedAt: 'x',
      },
      {
        jobId: 'b',
        status: 'PROCESSING',
        type: 'INVENTORY_CSV',
        title: 't',
        createdAt: 'x',
        updatedAt: 'x',
      },
      {
        jobId: 'c',
        status: 'COMPLETED',
        type: 'INVENTORY_CSV',
        title: 't',
        createdAt: 'x',
        updatedAt: 'x',
      },
    ]
    // Fallback global for environments resolving auto-imports to global
    vi.stubGlobal('useJobCookies', () => ({
      getJobsFromCookie: () => savedJobsHolder.jobs,
      saveJobsToCookie: () => {},
      removeJobFromCookie: () => {},
      clearJobsCookie: () => {},
    }))

    // Stub polling registry to observe calls
    const startSpy = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('useJobPollingRegistry', () => ({
      startPollingByJobType: startSpy,
    }))

    // Provide auto-imported useJobStore and create store instance
    const { useJobStore: realUseJobStore } = await import('~/stores/jobs')
    vi.stubGlobal('useJobStore', realUseJobStore)
    const store = realUseJobStore()
    // Sanity
    expect(store.getAllJobs).toHaveLength(0)

    const { useJobRestore } = await import('../use-job-restore')
    const { initializeJobs, isInitialized } = useJobRestore()
    expect(isInitialized.value).toBe(false)

    await initializeJobs()

    // 復元される
    expect(store.getAllJobs.map((j) => j.jobId).sort()).toEqual(['a', 'b', 'c'])
    // アクティブのみポーリング再開
    expect(startSpy).toHaveBeenCalledTimes(2)
    expect(startSpy).toHaveBeenNthCalledWith(1, 'INVENTORY_CSV', 'a')
    expect(startSpy).toHaveBeenNthCalledWith(2, 'INVENTORY_CSV', 'b')
    expect(isInitialized.value).toBe(true)

    // 2回目は何もしない
    await initializeJobs()
    expect(startSpy).toHaveBeenCalledTimes(2)
  })
})
