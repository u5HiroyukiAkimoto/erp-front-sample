export const useReportsEditingPeriod = () => {
  const isTwoMonthsBefore = (recordingDate: string) => {
    if (!recordingDate) return false

    // recordingDateのYYYY-MM部分だけ取り出す
    const [yearStr, monthStr] = recordingDate.split('-')
    const recordYear = Number(yearStr)
    const recordMonth = Number(monthStr)

    // 現在の年月
    const now = new Date()
    const nowYear = now.getFullYear()
    const nowMonth = now.getMonth() + 1 // getMonthは0始まりなので+1

    // 差分を計算（年も考慮して月単位に直す）
    const nowYearMonth = nowYear * 12 + nowMonth
    const recordYearMonth = recordYear * 12 + recordMonth

    return nowYearMonth - recordYearMonth >= 2
  }

  return {
    isTwoMonthsBefore,
  }
}
