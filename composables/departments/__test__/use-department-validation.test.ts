import { describe, it, expect } from 'vitest'
import { useDepartmentValidation } from '~/composables/departments/use-department-validation'
import type { DepartmentData } from '~/stores/departments/types'

describe('useDepartmentValidation', () => {
  const { validateDepartmentData } = useDepartmentValidation()

  describe('validateDepartmentData', () => {
    it('すべての必須項目が正しく入力されている場合、バリデーションが成功する', () => {
      const validDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(validDepartment)

      expect(result.isValid).toBe(true)
      expect(result.errors).toEqual([])
    })

    it('部門IDが0または負の数の場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 0,
        name: '開発部',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('部門ID')
    })

    it('部門IDが負の数の場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: -1,
        name: '開発部',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('部門ID')
    })

    it('部門名が空文字の場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('部門名')
    })

    it('部門名が空白文字のみの場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '   ',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('部門名')
    })

    it('部門略称が空文字の場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('部門略称')
    })

    it('部門略称が空白文字のみの場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '   ',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('部門略称')
    })

    it('複数の項目でバリデーションエラーが発生した場合、すべてのエラーが返される', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 0,
        name: '',
        abbreviation: '   ',
        locationId: 0,
        locationName: '',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toEqual(['部門ID', '部門名', '部門略称', '拠点名'])
    })

    it('すべての項目が無効な場合、すべてのエラーが返される', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: -1,
        name: '   ',
        abbreviation: '',
        locationId: -1,
        locationName: '',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toEqual(['部門ID', '部門名', '部門略称', '拠点名'])
    })

    it('拠点IDが0の場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        locationId: 0,
        locationName: '',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('拠点名')
    })

    it('拠点IDが負の数の場合、バリデーションエラーが発生する', () => {
      const invalidDepartment: DepartmentData = {
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        locationId: -1,
        locationName: '',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const result = validateDepartmentData(invalidDepartment)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('拠点名')
    })
  })
})
