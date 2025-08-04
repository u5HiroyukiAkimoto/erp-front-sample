import { describe, it, expect, vi } from 'vitest'
import {
  useYearMonthValidation,
  getCurrentYearMonth,
} from '../use-date-validation'

// dayjs のモック
vi.mock('dayjs', () => ({
  default: vi.fn(() => ({
    year: () => 2024,
    month: () => 0, // 0ベース（1月）
  })),
}))

describe('useYearMonthValidation', () => {
  it('有効な年月の場合、trueを返す', () => {
    const result = useYearMonthValidation('2024', '1')
    expect(result.value).toBe(true)
  })

  it('有効な年月の場合（数値）、trueを返す', () => {
    const result = useYearMonthValidation(2024, 1)
    expect(result.value).toBe(true)
  })

  it('無効な年の場合、falseを返す', () => {
    const result = useYearMonthValidation('1999', '1')
    expect(result.value).toBe(false)
  })

  it('無効な月の場合、falseを返す', () => {
    const result = useYearMonthValidation('2024', '13')
    expect(result.value).toBe(false)
  })

  it('非数値の場合、falseを返す', () => {
    const result = useYearMonthValidation('abc', 'def')
    expect(result.value).toBe(false)
  })

  it('年の境界値テスト - 最小値（2000年）', () => {
    const result = useYearMonthValidation('2000', '1')
    expect(result.value).toBe(true)
  })

  it('年の境界値テスト - 最大値（2099年）', () => {
    const result = useYearMonthValidation('2099', '12')
    expect(result.value).toBe(true)
  })

  it('月の境界値テスト - 最小値（1月）', () => {
    const result = useYearMonthValidation('2024', '1')
    expect(result.value).toBe(true)
  })

  it('月の境界値テスト - 最大値（12月）', () => {
    const result = useYearMonthValidation('2024', '12')
    expect(result.value).toBe(true)
  })
})

describe('getCurrentYearMonth', () => {
  it('現在の年月を正しく返す', () => {
    const result = getCurrentYearMonth()

    expect(result.year).toBe('2024')
    expect(result.month).toBe('1') // 0ベース + 1 = 1月
  })
})
