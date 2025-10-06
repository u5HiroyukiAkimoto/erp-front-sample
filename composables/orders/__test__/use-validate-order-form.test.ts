import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useValidateOrderForm } from '../use-validate-order-form'
import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'

describe('useValidateOrderForm', () => {
  const { validate } = useValidateOrderForm()

  const createValidFormData = (): OrdersEditData => ({
    id: null,
    code: 'ORDER001',
    name: '工事名',
    siteId: 'site-001',
    projectId: 1,
    projectCode: 'PROJ001',
    projectName: 'プロジェクト名',
    isSbRelated: true,
    constructionStatusId: 1,
    employeeId: 1,
    managerName: '担当者名',
    acceptancePlannedMonth: '2025-09',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z',
  })

  describe('validate', () => {
    it('全ての必須フィールドが入力されている場合は空配列を返す', () => {
      const formData = ref(createValidFormData())

      const result = validate(formData)

      expect(result).toEqual([])
    })

    it('codeが空の場合はエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        code: '',
      })

      const result = validate(formData)

      expect(result).toContain('オーダーID')
    })

    it('nameが空の場合はエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        name: '',
      })

      const result = validate(formData)

      expect(result).toContain('工事名')
    })

    it('constructionStatusIdが0の場合はエラーを返す（0は無効な値）', () => {
      const formData = ref({
        ...createValidFormData(),
        constructionStatusId: 0,
      })

      const result = validate(formData)

      expect(result).toContain('オーダーステータス')
    })

    it('constructionStatusIdが1以上の場合はエラーにならない', () => {
      const formData = ref({
        ...createValidFormData(),
        constructionStatusId: 1,
      })

      const result = validate(formData)

      expect(result).not.toContain('オーダーステータス')
    })

    it('constructionStatusIdがnullの場合はエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        constructionStatusId: null as unknown as number,
      })

      const result = validate(formData)

      expect(result).toContain('オーダーステータス')
    })

    it('constructionStatusIdがundefinedの場合はエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        constructionStatusId: undefined as unknown as number,
      })

      const result = validate(formData)

      expect(result).toContain('オーダーステータス')
    })

    it('managerNameが空の場合はエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        employeeId: null,
        managerName: '',
      })

      const result = validate(formData)

      expect(result).toContain('担当者')
    })

    it('projectIdがnullの場合はエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        projectId: null,
      })

      const result = validate(formData)

      expect(result).toContain('プロジェクト名')
    })

    it('複数のフィールドが空の場合は複数のエラーを返す', () => {
      const formData = ref({
        ...createValidFormData(),
        code: '',
        name: '',
        constructionStatusId: 0,
        employeeId: null,
        managerName: '',
        projectId: null,
      })

      const result = validate(formData)

      expect(result).toContain('オーダーID')
      expect(result).toContain('工事名')
      expect(result).toContain('オーダーステータス')
      expect(result).toContain('担当者')
      expect(result).toContain('プロジェクト名')
      expect(result).toHaveLength(5)
    })

    it('isSbRelatedがfalseの場合はエラーにならない', () => {
      const formData = ref({
        ...createValidFormData(),
        isSbRelated: false,
      })

      const result = validate(formData)

      expect(result).toEqual([])
    })

    it('isSbRelatedがtrueの場合はエラーにならない', () => {
      const formData = ref({
        ...createValidFormData(),
        isSbRelated: true,
      })

      const result = validate(formData)

      expect(result).toEqual([])
    })
  })
})
