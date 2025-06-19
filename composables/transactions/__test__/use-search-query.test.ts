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
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
      })

      const query = {
        type: 'credits',
        'branch-name': '本社',
        department: '営業部',
        'project-name': 'プロジェクトA',
        'site-id': 'SITE001',
        'order-id': '123',
        'supplier-id': '456',
        'work-name': '工事A',
        'due-date': '2024-01-15',
        'category-name': '売上高',
        'is-sb-related': 'true',
        'amount-min': '10000',
        'amount-max': '50000',
        remarks: 'テスト備考',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.tab).toBe('credits')
      expect(searchConditions.value.branchName).toBe('本社')
      expect(searchConditions.value.department).toBe('営業部')
      expect(searchConditions.value.projectName).toBe('プロジェクトA')
      expect(searchConditions.value.siteId).toBe('SITE001')
      expect(searchConditions.value.orderId).toBe(123)
      expect(searchConditions.value.supplierId).toBe(456)
      expect(searchConditions.value.workName).toBe('工事A')
      expect(searchConditions.value.categoryName).toBe('売上高')
      expect(searchConditions.value.isSbRelated).toBe(true)
      expect(searchConditions.value.amountMin).toBe(10000)
      expect(searchConditions.value.amountMax).toBe(50000)
      expect(searchConditions.value.remarks).toBe('テスト備考')
    })

    it('日付文字列を正しくDateオブジェクトに変換する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
      })

      const query = {
        'due-date': '2024-01-15',
        'start-date': '2024-01-01',
        'end-date': '2024-01-31',
        'debits-date': '2024-01-20',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      // dayjsで変換された日付は、JSのDateとタイムゾーンが異なる可能性があるため、
      // 日付部分のみを比較する
      expect(
        dayjs(searchConditions.value.dueDate as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-15')
      expect(
        dayjs(searchConditions.value.startDate as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-01')
      expect(
        dayjs(searchConditions.value.endDate as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-31')
      expect(
        dayjs(searchConditions.value.debitsDate as Date).format('YYYY-MM-DD')
      ).toBe('2024-01-20')
    })

    it('不正な日付文字列の場合は空文字を設定する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
      })

      const query = {
        'due-date': 'invalid-date',
        'start-date': '',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.dueDate).toBe('')
      expect(searchConditions.value.startDate).toBe('')
    })

    it('tabの値が不正な場合はデフォルト値"all"を設定する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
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
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
      })

      const query = {
        'order-id': 'not-a-number',
        'supplier-id': 'invalid',
        'amount-min': 'invalid',
        'amount-max': 'invalid',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.orderId).toBe(null)
      expect(searchConditions.value.supplierId).toBe(null)
      expect(searchConditions.value.amountMin).toBe(null)
      expect(searchConditions.value.amountMax).toBe(null)
    })

    it('配列の値の場合は最初の要素を使用する', () => {
      const searchConditions = ref<SearchConditions>({
        tab: 'all',
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
      })

      const query = {
        type: ['credits', 'debits'],
        'branch-name': ['本社', '支社'],
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.tab).toBe('credits')
      expect(searchConditions.value.branchName).toBe('本社')
    })
  })

  describe('buildQueryParams', () => {
    it('SearchConditionsからAPIリクエストパラメータを構築する', () => {
      const searchConditions: SearchConditions = {
        tab: 'credits',
        branchName: '本社',
        department: '営業部',
        projectName: 'プロジェクトA',
        siteId: 'SITE001',
        orderId: 123,
        supplierId: 456,
        workName: '工事A',
        dueDate: new Date('2024-01-15'),
        categoryName: '売上高',
        isSbRelated: true,
        debitsDate: '',
        amountMin: 10000,
        amountMax: 50000,
        invoiceType: '',
        remarks: 'テスト備考',
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-01-31'),
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('type')).toBe('credits')
      expect(params.get('branch-name')).toBe('本社')
      expect(params.get('department')).toBe('営業部')
      expect(params.get('project-name')).toBe('プロジェクトA')
      expect(params.get('site-id')).toBe('SITE001')
      expect(params.get('order-id')).toBe('123')
      expect(params.get('supplier-id')).toBe('456')
      expect(params.get('work-name')).toBe('工事A')
      expect(params.get('due-date')).toBe('2024-01-15')
      expect(params.get('category-name')).toBe('売上高')
      expect(params.get('is-sb-related')).toBe('true')
      expect(params.get('amount-min')).toBe('10000')
      expect(params.get('amount-max')).toBe('50000')
      expect(params.get('remarks')).toBe('テスト備考')
      expect(params.get('start-date')).toBe('2024-01-01')
      expect(params.get('end-date')).toBe('2024-01-31')
    })

    it('debitsタブの場合はタブ固有データを含む', () => {
      const searchConditions: SearchConditions = {
        tab: 'debits',
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: new Date('2024-01-20'),
        amountMin: null,
        amountMax: null,
        invoiceType: 'INVOICE_TYPE_A',
        remarks: '',
        startDate: '',
        endDate: '',
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('type')).toBe('debits')
      // debitsDateはDate型のためtoString()された値になる
      expect(params.get('debitsDate')).toContain('2024')
      expect(params.get('invoiceType')).toBe('INVOICE_TYPE_A')
    })

    it('空の値や null の値は除外される', () => {
      const searchConditions: SearchConditions = {
        tab: 'all',
        branchName: '',
        department: '営業部',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: 456,
        workName: '',
        dueDate: '',
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: '',
        endDate: '',
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('type')).toBe('all')
      expect(params.get('department')).toBe('営業部')
      expect(params.get('supplier-id')).toBe('456')
      expect(params.get('branch-name')).toBe(null)
      expect(params.get('project-name')).toBe(null)
      expect(params.get('order-id')).toBe(null)
      expect(params.get('work-name')).toBe(null)
      expect(params.get('due-date')).toBe(null)
    })

    it('日付がDateオブジェクトの場合、YYYY-MM-DD形式に変換される', () => {
      const searchConditions: SearchConditions = {
        tab: 'all',
        branchName: '',
        department: '',
        projectName: '',
        siteId: '',
        orderId: null,
        supplierId: null,
        workName: '',
        dueDate: new Date('2024-01-15'),
        categoryName: '',
        isSbRelated: null,
        debitsDate: '',
        amountMin: null,
        amountMax: null,
        invoiceType: '',
        remarks: '',
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-01-31'),
      }

      const result = buildQueryParams(searchConditions)
      const params = new URLSearchParams(result)

      expect(params.get('due-date')).toBe('2024-01-15')
      expect(params.get('start-date')).toBe('2024-01-01')
      expect(params.get('end-date')).toBe('2024-01-31')
    })
  })
})
