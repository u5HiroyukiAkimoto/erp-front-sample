import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import { useReportsSearchQuery } from '../use-search-query'
import type { SearchConditions } from '@/components/containers/reports/types/search'

describe('useReportsSearchQuery', () => {
  const { buildQueryParams, setSearchConditionsFromQuery } =
    useReportsSearchQuery()

  describe('buildQueryParams', () => {
    it('検索条件から正しいクエリパラメータを生成する', () => {
      const searchConditions: SearchConditions = {
        recordingDate: new Date('2025-08-01'),
        orderCode: '12345',
        siteId: '67890',
        isDone: true,
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('recording-date')).toBe('2025-08')
      expect(params.get('order-code')).toBe('12345')
      expect(params.get('site-id')).toBe('67890')
      expect(params.get('is-done')).toBe('true')
    })

    it('空の検索条件の場合、現在月のみ設定される', () => {
      const searchConditions: SearchConditions = {
        recordingDate: new Date(),
        orderCode: '',
        siteId: '',
        isDone: null,
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('recording-date')).toBe(dayjs().format('YYYY-MM'))
      expect(params.has('order-code')).toBe(false)
      expect(params.has('site-id')).toBe(false)
      expect(params.has('is-done')).toBe(false)
    })

    it('is-doneがfalseの場合、クエリパラメータに含まれる', () => {
      const searchConditions: SearchConditions = {
        recordingDate: new Date('2025-08-01'),
        orderCode: '',
        siteId: '',
        isDone: false,
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('is-done')).toBe('false')
    })

    it('orderCodeが数値の場合、文字列として設定される', () => {
      const searchConditions: SearchConditions = {
        recordingDate: new Date('2025-08-01'),
        orderCode: '12345',
        siteId: '',
        isDone: null,
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('order-code')).toBe('12345')
    })

    it('siteIdが数値の場合、文字列として設定される', () => {
      const searchConditions: SearchConditions = {
        recordingDate: new Date('2025-08-01'),
        orderCode: '',
        siteId: '67890',
        isDone: null,
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('site-id')).toBe('67890')
    })
  })

  describe('setSearchConditionsFromQuery', () => {
    it('URLクエリから検索条件を正しく設定する', () => {
      const searchConditions = ref<SearchConditions>({
        recordingDate: new Date(),
        orderCode: '',
        siteId: '',
        isDone: null,
      })

      const query: LocationQuery = {
        'recording-date': '2025-08-01',
        'order-code': '12345',
        'site-id': '67890',
        'is-done': 'true',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.recordingDate).toBeInstanceOf(Date)
      expect(searchConditions.value.orderCode).toBe('12345')
      expect(searchConditions.value.siteId).toBe('67890')
      expect(searchConditions.value.isDone).toBe(true)
    })

    it('is-doneがfalseの場合、正しく設定される', () => {
      const searchConditions = ref<SearchConditions>({
        recordingDate: new Date(),
        orderCode: '',
        siteId: '',
        isDone: null,
      })

      const query: LocationQuery = {
        'is-done': 'false',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.isDone).toBe(false)
    })

    it('無効な日付の場合、現在日時が設定される', () => {
      const searchConditions = ref<SearchConditions>({
        recordingDate: new Date(),
        orderCode: '',
        siteId: '',
        isDone: null,
      })

      const query: LocationQuery = {
        'recording-date': 'invalid-date',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.recordingDate).toBeInstanceOf(Date)
    })

    it('recording-dateがYYYY-MM-DD形式の場合、正しく日付に変換される', () => {
      const searchConditions = ref<SearchConditions>({
        recordingDate: new Date(),
        orderCode: '',
        siteId: '',
        isDone: null,
      })

      const query: LocationQuery = {
        'recording-date': '2025-08-15',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.recordingDate).toBeInstanceOf(Date)
      expect(searchConditions.value.recordingDate.getFullYear()).toBe(2025)
      expect(searchConditions.value.recordingDate.getMonth()).toBe(7) // 0ベースなので7=8月
    })

    it('null値は無視される', () => {
      const searchConditions = ref<SearchConditions>({
        recordingDate: new Date(),
        orderCode: 'existing',
        siteId: 'existing',
        isDone: true,
      })

      const query: LocationQuery = {
        'order-code': null,
      }

      setSearchConditionsFromQuery(query, searchConditions)

      // 既存の値が保持される
      expect(searchConditions.value.orderCode).toBe('existing')
      expect(searchConditions.value.siteId).toBe('existing')
      expect(searchConditions.value.isDone).toBe(true)
    })

    it('存在しないプロパティは無視される', () => {
      const initialDate = new Date()
      const searchConditions = ref<SearchConditions>({
        recordingDate: initialDate,
        orderCode: '',
        siteId: '',
        isDone: null,
      })

      const query: LocationQuery = {
        'unknown-property': 'value',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      // 変更されない
      expect(searchConditions.value.recordingDate).toBe(initialDate)
      expect(searchConditions.value.orderCode).toBe('')
      expect(searchConditions.value.siteId).toBe('')
      expect(searchConditions.value.isDone).toBe(null)
    })
  })
})
