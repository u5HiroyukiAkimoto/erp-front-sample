import { describe, it, expect, vi, beforeEach } from 'vitest'
import dayjs from 'dayjs'
import { useCurrentMonthValidation } from '../use-current-month-validation'

// navigateToのモック
const mockNavigateTo = vi.fn()
vi.stubGlobal('navigateTo', mockNavigateTo)

// useSnackbarStoreのモック
const mockShowError = vi.fn()
const mockUseSnackbarStore = vi.fn(() => ({
  showError: mockShowError,
}))
vi.stubGlobal('useSnackbarStore', mockUseSnackbarStore)

describe('useCurrentMonthValidation', () => {
  const { isCurrentMonth, redirectIfNotCurrentMonth } =
    useCurrentMonthValidation()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('isCurrentMonth', () => {
    it('当月（前月）の場合、trueを返す', () => {
      // 現在が2025年8月なので、当月は2025年7月
      const currentMonth = dayjs().subtract(1, 'month')
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 1).toString() // dayjsは0ベースなので+1

      const result = isCurrentMonth(year, month)
      expect(result).toBe(true)
    })

    it('当月以外の場合、falseを返す', () => {
      // 現在月（2025年8月）は当月ではない
      const currentMonth = dayjs()
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 1).toString()

      const result = isCurrentMonth(year, month)
      expect(result).toBe(false)
    })

    it('年が異なる場合、falseを返す', () => {
      const currentMonth = dayjs().subtract(1, 'month')
      const year = (currentMonth.year() - 1).toString() // 前年
      const month = (currentMonth.month() + 1).toString()

      const result = isCurrentMonth(year, month)
      expect(result).toBe(false)
    })

    it('月が異なる場合、falseを返す', () => {
      const currentMonth = dayjs().subtract(1, 'month')
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 2).toString() // 2ヶ月前

      const result = isCurrentMonth(year, month)
      expect(result).toBe(false)
    })

    it('空文字の年の場合、falseを返す', () => {
      const result = isCurrentMonth('', '07')
      expect(result).toBe(false)
    })

    it('空文字の月の場合、falseを返す', () => {
      const result = isCurrentMonth('2025', '')
      expect(result).toBe(false)
    })

    it('両方が空文字の場合、falseを返す', () => {
      const result = isCurrentMonth('', '')
      expect(result).toBe(false)
    })

    it('1桁の月でも正しく判定する', () => {
      // 当月の1桁表記でもtrueを返す
      const currentMonth = dayjs().subtract(1, 'month')
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 1).toString()

      const result = isCurrentMonth(year, month)
      expect(result).toBe(true)
    })
  })

  describe('redirectIfNotCurrentMonth', () => {
    it('当月の場合、リダイレクトしない', () => {
      const currentMonth = dayjs().subtract(1, 'month')
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 1).toString()

      const result = redirectIfNotCurrentMonth(year, month, 'ORDER123')

      expect(result).toBe(false)
    })

    it('当月以外の場合、trueを返す', () => {
      const currentMonth = dayjs()
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 1).toString()

      const result = redirectIfNotCurrentMonth(year, month, 'ORDER123')

      expect(result).toBe(true)
    })

    it('年が異なる場合もtrueを返す', () => {
      const currentMonth = dayjs().subtract(1, 'month')
      const year = (currentMonth.year() - 1).toString()
      const month = (currentMonth.month() + 1).toString()

      const result = redirectIfNotCurrentMonth(year, month, 'ORDER456')

      expect(result).toBe(true)
    })

    it('月が異なる場合もtrueを返す', () => {
      const currentMonth = dayjs().subtract(1, 'month')
      const year = currentMonth.year().toString()
      const month = (currentMonth.month() + 2).toString()

      const result = redirectIfNotCurrentMonth(year, month, 'ORDER789')

      expect(result).toBe(true)
    })
  })
})
