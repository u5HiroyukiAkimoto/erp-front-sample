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
        lastName: '',
        firstName: '',
        email: '',
        roleId: null,
        departmentId: null,
        remarks: '',
      })

      const query = {
        'last-name': '田中',
        'first-name': '太郎',
        email: 'tanaka@example.com',
        'role-id': '1',
        'department-id': '1',
        remarks: 'テスト備考',
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.lastName).toBe('田中')
      expect(searchConditions.value.firstName).toBe('太郎')
      expect(searchConditions.value.email).toBe('tanaka@example.com')
      expect(searchConditions.value.roleId).toBe(1)
      expect(searchConditions.value.departmentId).toBe(1)
      expect(searchConditions.value.remarks).toBe('テスト備考')
    })

    it('一部のクエリパラメータが存在しない場合は初期値を維持する', () => {
      const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
      const searchConditions = ref<SearchEmployees>({
        lastName: '',
        firstName: '',
        email: '',
        roleId: null,
        departmentId: null,
        remarks: '',
      })

      const query = {
        'last-name': '田中',
        // firstName, email と role-id は未設定
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.lastName).toBe('田中')
      expect(searchConditions.value.firstName).toBe('')
      expect(searchConditions.value.email).toBe('')
      expect(searchConditions.value.roleId).toBe(null)
      expect(searchConditions.value.departmentId).toBe(null)
      expect(searchConditions.value.remarks).toBe('')
    })

    it('配列形式のクエリパラメータは無視する', () => {
      const { setSearchConditionsFromQuery } = useEmployeeSearchQuery()
      const searchConditions = ref<SearchEmployees>({
        lastName: '',
        firstName: '',
        email: '',
        roleId: null,
        departmentId: null,
        remarks: '',
      })

      const query = {
        'last-name': ['田中', '佐藤'], // 配列形式
        'first-name': ['太郎', '花子'], // 配列形式
        email: 'tanaka@example.com',
        'role-id': '1',
        'department-id': ['1', '2'], // 配列形式
      }

      setSearchConditionsFromQuery(query, searchConditions)

      expect(searchConditions.value.lastName).toBe('')
      expect(searchConditions.value.firstName).toBe('')
      expect(searchConditions.value.email).toBe('tanaka@example.com')
      expect(searchConditions.value.roleId).toBe(1)
      expect(searchConditions.value.departmentId).toBe(null)
    })
  })

  describe('buildQueryParams', () => {
    it('検索条件からクエリパラメータ文字列を正しく構築する', () => {
      const { buildQueryParams } = useEmployeeSearchQuery()
      const searchConditions: SearchEmployees = {
        lastName: '田中',
        firstName: '太郎',
        email: 'tanaka@example.com',
        roleId: 1,
        departmentId: 1,
        remarks: 'テスト備考',
      }

      const result = buildQueryParams(searchConditions)

      expect(result).toBe(
        'department-id=1&last-name=%E7%94%B0%E4%B8%AD&first-name=%E5%A4%AA%E9%83%8E&email=tanaka%40example.com&role-id=1&remarks=%E3%83%86%E3%82%B9%E3%83%88%E5%82%99%E8%80%83'
      )
    })

    it('空の検索条件は除外される', () => {
      const { buildQueryParams } = useEmployeeSearchQuery()
      const searchConditions: SearchEmployees = {
        lastName: '田中',
        firstName: '',
        email: '',
        roleId: null,
        departmentId: null,
        remarks: '',
      }

      const result = buildQueryParams(searchConditions)

      expect(result).toBe('last-name=%E7%94%B0%E4%B8%AD')
    })

    it('すべての検索条件が空の場合は空文字列を返す', () => {
      const { buildQueryParams } = useEmployeeSearchQuery()
      const searchConditions: SearchEmployees = {
        lastName: '',
        firstName: '',
        email: '',
        roleId: null,
        departmentId: null,
        remarks: '',
      }

      const result = buildQueryParams(searchConditions)

      expect(result).toBe('')
    })
  })
})
