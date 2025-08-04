import dayjs from 'dayjs'

export default defineNuxtRouteMiddleware((to) => {
  // レポート関連の年月パスのバリデーション
  if (to.path.includes('/reports/') && to.params.year && to.params.month) {
    const year = parseInt(to.params.year as string)
    const month = parseInt(to.params.month as string)
    
    // 年月の妥当性チェック
    const isValidYear = !isNaN(year) && year >= 2000 && year <= 2099
    const isValidMonth = !isNaN(month) && month >= 1 && month <= 12
    
    if (!isValidYear || !isValidMonth) {
      // 無効な日付の場合は当月にリダイレクト
      const currentYear = dayjs().year()
      const currentMonth = dayjs().month() + 1 // dayjsは0ベースなので+1
      
      const newPath = to.path
        .replace(/\/\d{4}\/\d{1,2}\//, `/${currentYear}/${currentMonth}/`)
      
      return navigateTo(newPath)
    }
  }
})
