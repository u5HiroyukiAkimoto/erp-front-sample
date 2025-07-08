import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import { useEmployeeSearchQuery } from '../use-search-query'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

// モック設定
const mockPush = vi.fn()
vi.mock('#app', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

describe('useEmployeeSearchQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('setSearchConditionsFromQuery', () => {
    it('URLクエリから検索条件を正しく復元する', () => {
      const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
      const searchConditions = ref<SearchEmployees>({
        fullName: '',
        email: '',
        authorityGroup: '',
        departmentName: '',
      })

      const query = {
        full_name: '田中太郎',
        email: 'tanaka@example.com',
        authority_group: 'admin',
        department_name: '',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.fullName).toBe('田中太郎')
      expect(searchConditions.value.email).toBe('tanaka@example.com')
      expect(searchConditions.value.authorityGroup).toBe('admin')
      expect(searchConditions.value.departmentName).toBe('')
    })

    it('一部のクエリパラメータが存在しない場合は初期値を維持する', () => {
      const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
      const searchConditions = ref<SearchEmployees>({
        fullName: '',
        email: '',
        authorityGroup: '',
        departmentName: '',
      })

      const query = {
        full_name: '田中太郎',
        // email と authority_group は未設定
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.fullName).toBe('田中太郎')
      expect(searchConditions.value.email).toBe('')
      expect(searchConditions.value.authorityGroup).toBe('')
      expect(searchConditions.value.departmentName).toBe('')
    })

    it('配列形式のクエリパラメータは無視する', () => {
      const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
      const searchConditions = ref<SearchEmployees>({
        fullName: '',
        email: '',
        authorityGroup: '',
        departmentName: '',
      })

      const query = {
        full_name: ['田中太郎', '佐藤花子'], // 配列形式
        email: 'tanaka@example.com',
        authority_group: 'admin',
        department_name: '',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.fullName).toBe('')
      expect(searchConditions.value.email).toBe('tanaka@example.com')
      expect(searchConditions.value.authorityGroup).toBe('admin')
      expect(searchConditions.value.departmentName).toBe('')
    })
  })

  describe('buildQueryParams', () => {
    it('検索条件からクエリパラメータ文字列を正しく構築する', () => {
      const { buildQueryParams } = useEmployeeSearchQuery()
      const searchConditions: SearchEmployees = {
        fullName: '田中太郎',
        email: 'tanaka@example.com',
        authorityGroup: 'admin',
        departmentName: '営業部',
      }

      const result = buildQueryParams(searchConditions)

      expect(result).toBe(
        'department_name=%E5%96%B6%E6%A5%AD%E9%83%A8&full_name=%E7%94%B0%E4%B8%AD%E5%A4%AA%E9%83%8E&email=tanaka%40example.com&authority_group=admin'
      )
    })

    it('空の検索条件は除外される', () => {
      const { buildQueryParams } = useEmployeeSearchQuery()
      const searchConditions: SearchEmployees = {
        fullName: '田中太郎',
        email: '',
        authorityGroup: '',
        departmentName: '',
      }

      const result = buildQueryParams(searchConditions)

      expect(result).toBe('full_name=%E7%94%B0%E4%B8%AD%E5%A4%AA%E9%83%8E')
    })

    it('すべての検索条件が空の場合は空文字列を返す', () => {
      const { buildQueryParams } = useEmployeeSearchQuery()
      const searchConditions: SearchEmployees = {
        fullName: '',
        email: '',
        authorityGroup: '',
        departmentName: '',
      }

      const result = buildQueryParams(searchConditions)

      expect(result).toBe('')
    })
  })
})
