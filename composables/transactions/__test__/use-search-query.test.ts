import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import dayjs from 'dayjs'
import { useTransactionSearchQuery } from '~/composables/transactions/use-search-query'
import type { SearchConditions } from '@/components/containers/transactions/types/search'

describe('useTransactionSearchQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const { buildQueryParams, setSearchConditionsFromQuery } =
    useTransactionSearchQuery()

  describe('setSearchConditionsFromQuery', () => {
    it('URLクエリからSearchConditionsを正しく設定する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      })

      const query = {
        type: 'credits',
        'branch-code': '本社',
        'department-id': '1',
        'project-name': 'プロジェクトA',
        'site-ids': '1,2',
        'order-ids': '3,4',
        'supplier-id': '456',
        'order-name': '工事A',
        'category-name': '売上高',
        'is-sb-related': 'true',
        'min-amount': '10000',
        'max-amount': '50000',
        remarks: 'テスト備考',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.tab).toBe('credits')
      expect(searchConditions.value.branchCode).toBe('本社')
      expect(searchConditions.value.departmentId).toBe(1)
      expect(searchConditions.value.projectName).toBe('プロジェクトA')
      expect(searchConditions.value.siteIds).toEqual([1, 2])
      expect(searchConditions.value.orderIds).toEqual([3, 4])
      expect(searchConditions.value.supplierId).toBe(456)
      expect(searchConditions.value.orderName).toBe('工事A')
      expect(searchConditions.value.categoryName).toBe('売上高')
      expect(searchConditions.value.isSbRelated).toBe(true)
      expect(searchConditions.value.amountMin).toBe(10000)
      expect(searchConditions.value.amountMax).toBe(50000)
      expect(searchConditions.value.remarks).toBe('テスト備考')
    })

    it('日付文字列を正しくDateオブジェクトに変換する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      })

      const query = {
        'created-start': '2024-01-01',
        'created-end': '2024-01-31',
        'expected-debit-date': '2024-01-20',
        'recording-start': '2024-01-15',
        'recording-end': '2024-01-30',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      // dayjsで変換された日付は、JSのDateとタイムゾーンが異なる可能性があるため、
      // 日付部分のみを比較する
      expect(
        dayjs(searchConditions.value.createdStart as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-01')
      expect(
        dayjs(searchConditions.value.createdEnd as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-31')
      expect(
        dayjs(searchConditions.value.debitsDate as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-20')
      expect(
        dayjs(searchConditions.value.recordingStart as Date).format(
          'YYYY-MM-DD'
        )
      ).toBe('2024-01-15')
      expect(
        dayjs(searchConditions.value.recordingEnd as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-30')
    })

    it('不正な日付文字列の場合は空文字を設定する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      })

      const query = {
        'recording-start': 'invalid-date',
        'create-start': '',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.recordingStart).toBe('')
      expect(searchConditions.value.createdStart).toBe('')
    })

    it('tabの値が不正な場合はデフォルト値"all"を設定する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdEnd: '',
        createdStart: '',
      })

      const query = {
        type: 'invalid-tab',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.tab).toBe('all')
    })

    it('数値が不正な場合はnullを設定する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      })

      const query = {
        'order-ids': 'not-a-number',
        'supplier-id': 'invalid',
        'amount-min': 'invalid',
        'amount-max': 'invalid',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.orderIds).toBe(null)
      expect(searchConditions.value.supplierId).toBe(null)
      expect(searchConditions.value.amountMin).toBe(null)
      expect(searchConditions.value.amountMax).toBe(null)
    })

    it('配列の値の場合は最初の要素を使用する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      })

      const query = {
        type: ['credits', 'debits'],
        'branch-code': ['本社', '支社'],
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.tab).toBe('credits')
      expect(searchConditions.value.branchCode).toBe('本社')
    })
  })

  describe('buildQueryParams', () => {
    it('SearchConditionsからAPIリクエストパラメータを構築する', () => {
      const searchConditions: SearchConditions = {
        tab: 'credits',
        branchCode: '本社',
        departmentId: 1,
        projectName: 'プロジェクトA',
        siteIds: [1, 2],
        orderIds: [2, 3],
        supplierId: 456,
        orderName: '工事A',
        recordingStart: new Date('2024-01-15'),
        recordingEnd: new Date('2024-01-30'),
        categoryName: '売上高',
        isSbRelated: true,
        debitsDate: '',
        amountMin: 10000,
        amountMax: 50000,
        // paymentMethod removed
        remarks: 'テスト備考',
        createdStart: new Date('2024-01-01'),
        createdEnd: new Date('2024-01-31'),
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('type')).toBe('credits')
      expect(params.get('branch-code')).toBe('本社')
      expect(params.get('department-id')).toBe('1')
      expect(params.get('project-name')).toBe('プロジェクトA')
      expect(params.get('site-ids')).toBe('1,2')
      expect(params.get('order-ids')).toBe('2,3')
      expect(params.get('supplier-id')).toBe('456')
      expect(params.get('order-name')).toBe('工事A')
      expect(params.get('recording-start')).toBe('2024-01-15')
      expect(params.get('recording-end')).toBe('2024-01-30')
      expect(params.get('category-name')).toBe('売上高')
      expect(params.get('is-sb-related')).toBe('true')
      expect(params.get('min-amount')).toBe('10000')
      expect(params.get('max-amount')).toBe('50000')
      expect(params.get('remarks')).toBe('テスト備考')
      expect(params.get('created-start')).toBe('2024-01-01')
      expect(params.get('created-end')).toBe('2024-01-31')
    })

    it('debitsタブの場合はタブ固有データを含む', () => {
      const searchConditions: SearchConditions = {
        tab: 'debits',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: new Date('2024-01-20'),
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('type')).toBe('debits')
      // debitsDateはDate型のためtoString()された値になる
      expect(params.get('expected-debit-date')).toContain('2024')
      // 出金の支払方法はフロントで廃止されたため、クエリに含めない
      expect(params.get('debit-method')).toBe(null)
    })

    it('空の値や null の値は除外される', () => {
      const searchConditions: SearchConditions = {
        tab: 'all',
        branchCode: '',
        departmentId: 1,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: 456,
        orderName: '',
        recordingStart: '',
        recordingEnd: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: '',
        createdEnd: '',
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('type')).toBe('all')
      expect(params.get('department-id')).toBe('1')
      expect(params.get('supplier-id')).toBe('456')
      expect(params.get('branch-name')).toBe(null)
      expect(params.get('project-name')).toBe(null)
      expect(params.get('order-ids')).toBe(null)
      expect(params.get('work-name')).toBe(null)
      expect(params.get('due-date')).toBe(null)
    })

    it('日付がDateオブジェクトの場合、YYYY-MM-DD形式に変換される', () => {
      const searchConditions: SearchConditions = {
        tab: 'all',
        branchCode: '',
        departmentId: null,
        projectName: '',
        siteIds: [],
        orderIds: [],
        supplierId: null,
        orderName: '',
        recordingStart: new Date('2024-01-01'),
        recordingEnd: new Date('2024-01-31'),
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        // paymentMethod removed
        remarks: '',
        createdStart: new Date('2024-01-15'),
        createdEnd: new Date('2024-01-31'),
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('recording-start')).toBe('2024-01-01')
      expect(params.get('recording-end')).toBe('2024-01-31')
      expect(params.get('created-start')).toBe('2024-01-15')
      expect(params.get('created-end')).toBe('2024-01-31')
    })
  })
})
