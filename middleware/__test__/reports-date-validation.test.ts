import * as Nuxt from '#app/composables/router'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import middleware from '../reports-date-validation'

// ===== モック: reports/use-date-validation composable =====
const isValid = ref(true)
const mockUseYearMonthValidation = vi.fn(
  (year: string | number, month: string | number) => {
    // 参照して未使用警告回避
    void year
    void month
    return isValid
  }
)
const mockGetCurrentYearMonth = vi.fn(() => ({ year: '2025', month: '09' }))

vi.mock('~/composables/reports/use-date-validation', () => ({
  useYearMonthValidation: (year: string, month: string) =>
    mockUseYearMonthValidation(year, month),
  getCurrentYearMonth: () => mockGetCurrentYearMonth(),
}))

// navigateTo / defineNuxtRouteMiddleware モック
const mockNavigateTo = vi.spyOn(Nuxt, 'navigateTo')
vi.stubGlobal('defineNuxtRouteMiddleware', (fn: unknown) => fn)

// 実行ヘルパー
const run = async (
  path: string,
  params: Record<string, string | undefined> = {}
) => {
  // @ts-expect-error: テスト用に最小限の route オブジェクトを渡す
  return middleware({ path, params })
}

describe('reports-date-validation middleware', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    isValid.value = true
  })

  it('対象外パスでは何もしない (/reports/ を含まない)', async () => {
    await run('/foo/2025/09/sales', { year: '2025', month: '09' })
    expect(mockUseYearMonthValidation).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('params.year / params.month が無い場合は何もしない', async () => {
    await run('/reports/summary')
    expect(mockUseYearMonthValidation).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('妥当な年月ならリダイレクトしない', async () => {
    isValid.value = true
    await run('/reports/2025/09/sales', { year: '2025', month: '09' })
    expect(mockUseYearMonthValidation).toHaveBeenCalledWith('2025', '09')
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('不正な年月なら当月へ置換してリダイレクト', async () => {
    isValid.value = false
    await run('/reports/2024/13/sales', { year: '2024', month: '13' })
    expect(mockUseYearMonthValidation).toHaveBeenCalledWith('2024', '13')
    // year 2024 -> 2025, month 13 -> 09
    expect(mockNavigateTo).toHaveBeenCalledWith('/reports/2025/09/sales')
  })

  it('年が範囲外 (1999) の場合もリダイレクト', async () => {
    isValid.value = false
    await run('/reports/1999/12/summary', { year: '1999', month: '12' })
    expect(mockUseYearMonthValidation).toHaveBeenCalledWith('1999', '12')
    expect(mockNavigateTo).toHaveBeenCalledWith('/reports/2025/09/summary')
  })

  it('数値でない year/month でもリダイレクト (parse失敗)', async () => {
    isValid.value = false
    await run('/reports/abcd/xx/detail', { year: 'abcd', month: 'xx' })
    expect(mockUseYearMonthValidation).toHaveBeenCalledWith('abcd', 'xx')
    expect(mockNavigateTo).toHaveBeenCalledWith('/reports/2025/09/detail')
  })

  it('置換は最初の該当年と月のみ対象 (パス内に他の数字があっても影響しない)', async () => {
    isValid.value = false
    await run('/reports/2024/13/sales/2024-13-detail', {
      year: '2024',
      month: '13',
    })
    // 先頭の /2024/ と /13 のみが置換される想定
    expect(mockNavigateTo).toHaveBeenCalledWith(
      '/reports/2025/09/sales/2024-13-detail'
    )
  })
})
