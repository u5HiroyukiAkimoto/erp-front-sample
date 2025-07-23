import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useOrderSearchQuery } from '../use-search-query'
import type { SearchOrders } from '@/components/containers/orders/types/search'

describe('useOrderSearchQuery', () => {
  const { buildQueryParams, setSearchConditionsFromQuery } =
    useOrderSearchQuery()

  describe('buildQueryParams', () => {
    it('全ての検索条件がある場合、適切なクエリパラメータを構築する', () => {
      const searchConditions: SearchOrders = {
        departmentId: '1',
        projectName: 'テストプロジェクト',
        siteId: 'site-001',
        code: 'ORDER001',
        name: '受注名',
        constructionStatus: '進行中',
        managerName: '管理者',
      }

      const result = buildQueryParams(searchConditions)
      expect(result).toContain('department-id=1')
      expect(result).toContain(
        'project-name=%E3%83%86%E3%82%B9%E3%83%88%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88'
      )
      expect(result).toContain('site-id=site-001')
      expect(result).toContain('code=ORDER001')
      expect(result).toContain('name=%E5%8F%97%E6%B3%A8%E5%90%8D')
      expect(result).toContain(
        'construction-status=%E9%80%B2%E8%A1%8C%E4%B8%AD'
      )
      expect(result).toContain('manager-name=%E7%AE%A1%E7%90%86%E8%80%85')
    })

    it('空の文字列は除外される', () => {
      const searchConditions: SearchOrders = {
        departmentId: '',
        projectName: 'テストプロジェクト',
        siteId: '',
        code: 'ORDER001',
        name: '',
        constructionStatus: '進行中',
        managerName: '',
      }

      const result = buildQueryParams(searchConditions)
      expect(result).not.toContain('department-id')
      expect(result).toContain(
        'project-name=%E3%83%86%E3%82%B9%E3%83%88%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88'
      )
      expect(result).not.toContain('site-id')
      expect(result).toContain('code=ORDER001')
      expect(result).not.toContain('name=%E5%8F%97%E6%B3%A8%E5%90%8D')
      expect(result).toContain(
        'construction-status=%E9%80%B2%E8%A1%8C%E4%B8%AD'
      )
      expect(result).not.toContain('manager-name')
    })

    it('空の値は除外される', () => {
      const searchConditions: SearchOrders = {
        departmentId: null,
        projectName: 'テストプロジェクト',
        siteId: '',
        code: '',
        name: '',
        constructionStatus: '',
        managerName: '',
      }

      const result = buildQueryParams(searchConditions)
      expect(result).toBe(
        'project-name=%E3%83%86%E3%82%B9%E3%83%88%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88'
      )
    })

    it('全ての条件が空の場合、空文字列を返す', () => {
      const searchConditions: SearchOrders = {
        departmentId: '',
        projectName: '',
        siteId: '',
        code: '',
        name: '',
        constructionStatus: '',
        managerName: '',
      }

      const result = buildQueryParams(searchConditions)
      expect(result).toBe('')
    })
  })

  describe('setSearchConditionsFromQuery', () => {
    it('URLクエリから検索条件を正しく設定する', () => {
      const searchConditions = ref<SearchOrders>({
        departmentId: '',
        projectName: '',
        siteId: '',
        code: '',
        name: '',
        constructionStatus: '',
        managerName: '',
      })

      const query = {
        'department-id': '1',
        'project-name': 'テストプロジェクト',
        'site-id': 'site-001',
        code: 'ORDER001',
        name: '受注名',
        'construction-status': '進行中',
        'manager-name': '管理者',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.departmentId).toBe('1')
      expect(searchConditions.value.projectName).toBe('テストプロジェクト')
      expect(searchConditions.value.siteId).toBe('site-001')
      expect(searchConditions.value.code).toBe('ORDER001')
      expect(searchConditions.value.name).toBe('受注名')
      expect(searchConditions.value.constructionStatus).toBe('進行中')
      expect(searchConditions.value.managerName).toBe('管理者')
    })

    it('配列値の場合は最初の要素を使用する', () => {
      const searchConditions = ref<SearchOrders>({
        departmentId: '',
        projectName: '',
        siteId: '',
        code: '',
        name: '',
        constructionStatus: '',
        managerName: '',
      })

      const query = {
        'department-id': ['1', '2'],
        'project-name': ['プロジェクト1', 'プロジェクト2'],
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.departmentId).toBe('1')
      expect(searchConditions.value.projectName).toBe('プロジェクト1')
    })

    it('nullやundefinedの値はスキップする', () => {
      const searchConditions = ref<SearchOrders>({
        departmentId: 'initial',
        projectName: 'initial',
        siteId: 'initial',
        code: 'initial',
        name: 'initial',
        constructionStatus: 'initial',
        managerName: 'initial',
      })

      const query = {
        'site-id': 'site-001',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.departmentId).toBe('initial')
      expect(searchConditions.value.projectName).toBe('initial')
      expect(searchConditions.value.siteId).toBe('site-001')
    })

    it('無効なキーは無視する', () => {
      const searchConditions = ref<SearchOrders>({
        departmentId: 'initial',
        projectName: 'initial',
        siteId: 'initial',
        code: 'initial',
        name: 'initial',
        constructionStatus: 'initial',
        managerName: 'initial',
      })

      const query = {
        'invalid-key': 'value',
        'department-id': '1',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.departmentId).toBe('1')
      expect(searchConditions.value.projectName).toBe('initial')
    })
  })
})
