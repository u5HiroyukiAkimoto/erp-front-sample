// @noErrors
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

// In-memory cookie mock state
type JobLite = {
  jobId: string
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
} & Record<string, unknown>
const cookieState: { jobs: JobLite[] } = { jobs: [] }

// Mock dayjs to return a fixed timestamp
vi.mock('dayjs', () => ({
  default: () => ({ toISOString: () => '2025-01-01T00:00:00.000Z' }),
}))

// Mock job cookies composable
const saveJobsToCookieMock = vi.fn((jobs: JobLite[]) => {
  cookieState.jobs = jobs.filter(
    (j) => j.status === 'PENDING' || j.status === 'PROCESSING'
  )
})
const getJobsFromCookieMock = vi.fn(() => cookieState.jobs)
const removeJobFromCookieMock = vi.fn((jobId: string) => {
  cookieState.jobs = cookieState.jobs.filter((j) => j.jobId !== jobId)
})

vi.mock('~/composables/jobs/use-job-cookies', () => ({
  useJobCookies: () => ({
    getJobsFromCookie: getJobsFromCookieMock,
    saveJobsToCookie: saveJobsToCookieMock,
    removeJobFromCookie: removeJobFromCookieMock,
    clearJobsCookie: vi.fn(),
  }),
}))

// SUT import after mocks
// eslint-disable-next-line import/first
import { useJobStore } from '../index'

describe('stores/jobs useJobStore', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    setActivePinia(createPinia())
    cookieState.jobs = []
    // clear store content if exists
    const store = useJobStore()
    // remove all existing jobs
    store.getAllJobs.forEach((j) => store.removeJob(j.jobId))
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('addJob: ジョブを追加し、cookieに保存する（PENDING, 固定時刻）', () => {
    const store = useJobStore()
    store.addJob('job1', 'タイトル', 'INVENTORY_CSV')

    const jobs = store.getAllJobs
    expect(jobs).toHaveLength(1)
    expect(jobs[0].jobId).toBe('job1')
    expect(jobs[0].status).toBe('PENDING')
    expect(jobs[0].createdAt).toBe('2025-01-01T00:00:00.000Z')
    expect(saveJobsToCookieMock).toHaveBeenCalledTimes(1)
    expect(cookieState.jobs.map((j) => j.jobId)).toContain('job1')
  })

  it('updateJobStatus: ステータス更新でcookie保存、completed/failed はアクティブから除外', () => {
    const store = useJobStore()
    store.addJob('job1', 'タイトル', 'INVENTORY_CSV')
    saveJobsToCookieMock.mockClear()

    store.updateJobStatus({
      jobId: 'job1',
      status: 'COMPLETED',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      errorDetail: undefined,
    })

    const completed = store.getCompletedJobs
    expect(completed).toHaveLength(1)
    expect(completed[0].status).toBe('COMPLETED')
    expect(saveJobsToCookieMock).toHaveBeenCalledTimes(1)
    // cookie はアクティブのみ保持
    expect(cookieState.jobs.find((j) => j.jobId === 'job1')).toBeUndefined()
  })

  it('removeJob: ジョブを削除し、cookieからも削除する', () => {
    const store = useJobStore()
    store.addJob('job1', 't', 'INVENTORY_CSV')
    store.addJob('job2', 't', 'INVENTORY_CSV')

    store.removeJob('job1')
    expect(store.getAllJobs.map((j: { jobId: string }) => j.jobId)).toEqual([
      'job2',
    ])
    expect(removeJobFromCookieMock).toHaveBeenCalledWith('job1')
  })

  it('getters: active/completed/count の整合性', () => {
    const store = useJobStore()
    store.addJob('a', 't', 'INVENTORY_CSV')
    store.addJob('b', 't', 'INVENTORY_CSV')
    store.updateJobStatus({
      jobId: 'b',
      status: 'PROCESSING',
      createdAt: 'x',
      updatedAt: 'x',
      errorDetail: undefined,
    })
    store.addJob('c', 't', 'INVENTORY_CSV')
    store.updateJobStatus({
      jobId: 'c',
      status: 'FAILED',
      createdAt: 'x',
      updatedAt: 'x',
      errorDetail: 'err',
    })

    expect(
      store.getActiveJobs.map((j: { jobId: string }) => j.jobId).sort()
    ).toEqual(['a', 'b'])
    expect(
      store.getCompletedJobs.map((j: { jobId: string }) => j.jobId)
    ).toEqual(['c'])
    expect(store.getJobCount).toEqual({ total: 3, active: 2, completed: 1 })
  })

  it('clearCompletedJobs: 完了ジョブだけ一括削除する', () => {
    const store = useJobStore()
    store.addJob('a', 't', 'INVENTORY_CSV')
    store.addJob('b', 't', 'INVENTORY_CSV')
    store.updateJobStatus({
      jobId: 'b',
      status: 'FAILED',
      createdAt: 'x',
      updatedAt: 'x',
      errorDetail: 'e',
    })

    store.clearCompletedJobs()
    expect(store.getAllJobs.map((j: { jobId: string }) => j.jobId)).toEqual([
      'a',
    ])
  })

  it('restoreJobsFromCookie: cookieから復元する', () => {
    cookieState.jobs = [
      {
        jobId: 'c1',
        status: 'PENDING',
        type: 'INVENTORY_CSV',
        title: 't',
        createdAt: 't',
        updatedAt: 't',
      },
      {
        jobId: 'c2',
        status: 'PROCESSING',
        type: 'INVENTORY_CSV',
        title: 't',
        createdAt: 't',
        updatedAt: 't',
      },
    ]
    const store = useJobStore()
    store.restoreJobsFromCookie()
    expect(
      store.getAllJobs.map((j: { jobId: string }) => j.jobId).sort()
    ).toEqual(['c1', 'c2'])
  })

  it('start/stopGlobalPolling: アクティブはスケジュールされ、停止で clearTimeout 呼び出し', async () => {
    const store = useJobStore()
    store.addJob('p1', 't', 'INVENTORY_CSV')

    const pollFn = vi.fn().mockResolvedValue(undefined)
    const clearSpy = vi.spyOn(window, 'clearTimeout')
    const setSpy = vi.spyOn(window, 'setTimeout').mockImplementation(((
      cb: TimerHandler,
      timeout?: number
    ) => {
      expect(typeof cb === 'function' || typeof cb === 'string').toBe(true)
      expect(timeout).toBe(1234)
      return 777 as unknown as number
    }) as unknown as typeof window.setTimeout)

    store.startGlobalPolling('p1', pollFn, 1234)
    await Promise.resolve()

    expect(pollFn).toHaveBeenCalled()
    expect(setSpy).toHaveBeenCalled()

    store.stopGlobalPolling('p1')
    expect(clearSpy).toHaveBeenCalledWith(777)

    setSpy.mockRestore()
  })

  it('startGlobalPolling: 完了状態ではスケジュールされない', async () => {
    const store = useJobStore()
    store.addJob('p2', 't', 'INVENTORY_CSV')
    store.updateJobStatus({
      jobId: 'p2',
      status: 'COMPLETED',
      createdAt: 'x',
      updatedAt: 'x',
      errorDetail: undefined,
    })

    const pollFn = vi.fn().mockResolvedValue(undefined)
    const setSpy = vi
      .spyOn(window, 'setTimeout')
      .mockImplementation(
        (() => 1 as unknown as number) as unknown as typeof window.setTimeout
      )

    store.startGlobalPolling('p2', pollFn, 500)
    await Promise.resolve()

    expect(pollFn).toHaveBeenCalled()
    expect(setSpy).not.toHaveBeenCalled()
    setSpy.mockRestore()
  })

  it('startGlobalPolling: エラー時は停止し、エラーが記録される', async () => {
    const store = useJobStore()
    store.addJob('p3', 't', 'INVENTORY_CSV')

    const pollFn = vi.fn().mockRejectedValue(new Error('fail'))
    const clearSpy = vi.spyOn(window, 'clearTimeout')
    const setSpy = vi
      .spyOn(window, 'setTimeout')
      .mockImplementation(
        (() => 99 as unknown as number) as unknown as typeof window.setTimeout
      )
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    store.startGlobalPolling('p3', pollFn, 500)
    await Promise.resolve()

    expect(pollFn).toHaveBeenCalled()
    // エラー時はスケジュールしない
    expect(setSpy).not.toHaveBeenCalled()
    expect(clearSpy).not.toHaveBeenCalled()
    expect(errSpy).toHaveBeenCalled()

    errSpy.mockRestore()
    setSpy.mockRestore()
  })
})
