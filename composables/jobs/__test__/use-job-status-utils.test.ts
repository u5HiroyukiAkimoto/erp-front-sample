import { describe, it, expect } from 'vitest'
import { useJobStatusUtils } from '../use-job-status-utils'

describe('composables/jobs/use-job-status-utils', () => {
  const utils = useJobStatusUtils()

  it('getStatusIcon: 各ステータスに対応したアイコンを返す', () => {
    expect(utils.getStatusIcon('PENDING')).toBe('mdi-clock-outline')
    expect(utils.getStatusIcon('PROCESSING')).toBe('mdi-loading')
    expect(utils.getStatusIcon('COMPLETED')).toBe('mdi-check-circle')
    expect(utils.getStatusIcon('FAILED')).toBe('mdi-alert-circle')
    // @ts-expect-error Intentional: passing non-JobStatus to verify default icon branch behavior
    expect(utils.getStatusIcon('OTHER')).toBe('mdi-help-circle')
  })

  it('getStatusColor: 各ステータスに対応した色を返す', () => {
    expect(utils.getStatusColor('PENDING')).toBe('grey')
    expect(utils.getStatusColor('PROCESSING')).toBe('blue')
    expect(utils.getStatusColor('COMPLETED')).toBe('green')
    expect(utils.getStatusColor('FAILED')).toBe('red')
    // @ts-expect-error Intentional: passing non-JobStatus to verify default color branch behavior
    expect(utils.getStatusColor('OTHER')).toBe('grey')
  })

  it('getStatusText: 各ステータスに対応した表示文言を返す', () => {
    expect(utils.getStatusText('PENDING')).toBe('待機中')
    expect(utils.getStatusText('PROCESSING')).toBe('処理中')
    expect(utils.getStatusText('COMPLETED')).toBe('完了')
    expect(utils.getStatusText('FAILED')).toBe('失敗')
    // @ts-expect-error Intentional: passing non-JobStatus to verify default text branch behavior
    expect(utils.getStatusText('OTHER')).toBe('不明')
  })

  it('isActiveStatus / isCompletedStatus の整合性', () => {
    expect(utils.isActiveStatus('PENDING')).toBe(true)
    expect(utils.isActiveStatus('PROCESSING')).toBe(true)
    expect(utils.isActiveStatus('COMPLETED')).toBe(false)
    expect(utils.isActiveStatus('FAILED')).toBe(false)

    expect(utils.isCompletedStatus('PENDING')).toBe(false)
    expect(utils.isCompletedStatus('PROCESSING')).toBe(false)
    expect(utils.isCompletedStatus('COMPLETED')).toBe(true)
    expect(utils.isCompletedStatus('FAILED')).toBe(true)
  })
})
