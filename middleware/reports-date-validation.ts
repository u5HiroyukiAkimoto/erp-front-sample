import {
  useYearMonthValidation,
  getCurrentYearMonth,
} from '~/composables/reports/use-date-validation'

export default defineNuxtRouteMiddleware((to) => {
  // レポート関連の年月パスのバリデーション
  if (to.path.includes('/reports/') && to.params.year && to.params.month) {
    const year = to.params.year as string
    const month = to.params.month as string

    // 年月の妥当性チェック
    const isValidDate = useYearMonthValidation(year, month)

    if (!isValidDate.value) {
      // 無効な日付の場合は当月にリダイレクト
      const { year: currentYear, month: currentMonth } = getCurrentYearMonth()

      const newPath = to.path
        .replace(`/${year}/`, `/${currentYear}/`)
        .replace(`/${month}`, `/${currentMonth}`)

      return navigateTo(newPath)
    }
  }
})
