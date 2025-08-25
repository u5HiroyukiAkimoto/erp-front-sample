import dayjs from 'dayjs'

/**
 * 指定された年月が当月かどうかを判定する
 * 当月は前月を指す（現在が2025年8月の場合、当月は2025年7月）
 * @param year 年（文字列）
 * @param month 月（文字列、1-12または0-11）
 * @returns 当月の場合true、そうでなければfalse
 */
export const useCurrentMonthValidation = () => {
  const isCurrentMonth = (year: string, month: string): boolean => {
    if (!year || !month) return false

    // 当月を取得（前月）
    const currentMonth = dayjs().subtract(1, 'month')

    // 渡された年月をdayjsオブジェクトに変換
    // monthが0ベースの場合と1ベースの場合を考慮
    const targetMonth = dayjs(`${year}-${month.padStart(2, '0')}-01`)

    if (!targetMonth.isValid()) return false

    // 年月が一致するかチェック
    return targetMonth.isSame(currentMonth, 'month')
  }

  /**
   * 当月でない場合に詳細画面にリダイレクトする
   * @param year 年（文字列）
   * @param month 月（文字列）
   * @param orderId オーダーID（文字列）
   */
  const redirectIfNotCurrentMonth = (
    year: string,
    month: string,
    orderId: string
  ) => {
    if (!isCurrentMonth(year, month)) {
      const snackbarStore = useSnackbarStore()
      const currentMonth = dayjs().subtract(1, 'month')
      const currentMonthText = currentMonth.format('YYYY年M月')

      snackbarStore.showError(
        `編集は当月（${currentMonthText}）のデータのみ可能です。`,
        5000
      )

      navigateTo(`/reports/${orderId}/${year}/${month}`)
      return true
    }
    return false
  }

  return {
    isCurrentMonth,
    redirectIfNotCurrentMonth,
  }
}
