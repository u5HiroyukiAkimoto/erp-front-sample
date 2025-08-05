import dayjs from 'dayjs'

/**
 * 年月の妥当性チェック
 * @param year 年（文字列または数値）
 * @param month 月（文字列または数値）
 * @returns 妥当性チェック結果
 */
export const useYearMonthValidation = (
  year: string | number,
  month: string | number
) => {
  const yearNum = typeof year === 'string' ? parseInt(year) : year
  const monthNum = typeof month === 'string' ? parseInt(month) : month

  return computed(() => {
    return (
      !isNaN(yearNum) &&
      !isNaN(monthNum) &&
      yearNum >= 2000 &&
      yearNum <= 2099 &&
      monthNum >= 1 &&
      monthNum <= 12
    )
  })
}

/**
 * 現在の年月を文字列で取得
 * @returns { year: string, month: string }
 */
export const getCurrentYearMonth = () => {
  const currentYear = dayjs().year().toString()
  const currentMonth = (dayjs().month() + 1).toString() // dayjsは0ベースなので+1

  return {
    year: currentYear,
    month: currentMonth,
  }
}

/**
 * 年月パラメータの妥当性チェックと自動リダイレクト用のcomposable
 * @param year 年パラメータ
 * @param month 月パラメータ
 * @param redirectPath リダイレクト先のパスパターン（{year}と{month}をプレースホルダーとして使用）
 */
export const useYearMonthRedirect = (
  year: string,
  month: string,
  redirectPath: string
) => {
  const isValidDate = useYearMonthValidation(year, month)

  watchEffect(() => {
    if (!isValidDate.value) {
      const { year: currentYear, month: currentMonth } = getCurrentYearMonth()
      const newPath = redirectPath
        .replace('{year}', currentYear)
        .replace('{month}', currentMonth)

      navigateTo(newPath)
    }
  })

  return {
    isValidDate,
  }
}
