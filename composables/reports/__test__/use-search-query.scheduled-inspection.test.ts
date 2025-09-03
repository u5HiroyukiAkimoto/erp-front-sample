import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import { useReportsSearchQuery } from '../use-search-query'
import type { SearchConditions } from '@/components/containers/reports/types/search'

// 検収予定日（範囲）のクエリ生成・復元テスト

describe('useReportsSearchQuery - scheduled inspection range', () => {
  const { buildQueryParams, setSearchConditionsFromQuery } =
    useReportsSearchQuery()

  it('scheduled-inspection start/end をYYYY-MMでクエリに含める（録画月は従来動作）', () => {
    const start = dayjs('2025-02-01').toDate()
    const end = dayjs('2025-04-30').toDate()

    const searchConditions: SearchConditions = {
      recordingDate: new Date('2025-08-01'),
      orderCode: '',
      siteId: '',
      isDone: null,
      scheduledInspectionStart: start,
      scheduledInspectionEnd: end,
    }

    const result = buildQueryParams(searchConditions)
    const params = new URLSearchParams(result)

    // URLクエリではYYYY-MMで表現（コンポーネント整合）
    expect(params.get('scheduled-inspection-start')).toBe('2025-02')
    expect(params.get('scheduled-inspection-end')).toBe('2025-04')
  })

  it('scheduled-inspection start/end が未指定ならクエリに含めない', () => {
    const searchConditions: SearchConditions = {
      recordingDate: new Date('2025-08-01'),
      orderCode: '',
      siteId: '',
      isDone: null,
      scheduledInspectionStart: undefined,
      scheduledInspectionEnd: undefined,
    }

    const result = buildQueryParams(searchConditions)
    const params = new URLSearchParams(result)

    expect(params.has('scheduled-inspection-start')).toBe(false)
    expect(params.has('scheduled-inspection-end')).toBe(false)
  })

  it('URLクエリから start/end を Date として復元できる', () => {
    const searchConditions = ref<SearchConditions>({
      recordingDate: new Date('2025-08-01'),
      orderCode: '',
      siteId: '',
      isDone: null,
    })

    const query: LocationQuery = {
      'scheduled-inspection-start': '2025-02',
      'scheduled-inspection-end': '2025-04',
    }

    setSearchConditionsFromQuery(query, searchConditions)

    expect(searchConditions.value.scheduledInspectionStart).toBeInstanceOf(Date)
    expect(searchConditions.value.scheduledInspectionEnd).toBeInstanceOf(Date)

    const s = searchConditions.value.scheduledInspectionStart as Date
    const e = searchConditions.value.scheduledInspectionEnd as Date
    expect(dayjs(s).format('YYYY-MM')).toBe('2025-02')
    expect(dayjs(e).format('YYYY-MM')).toBe('2025-04')
  })
})
