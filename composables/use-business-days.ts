import dayjs from 'dayjs'
import HolidayJp from '@holiday-jp/holiday_jp'

/**
 * 営業日を計算するためのcomposable
 */
export const useBusinessDays = () => {
  /**
   * 指定された日付が営業日かどうかを判定
   * @param date 判定する日付
   * @returns 営業日の場合true
   */
  const isBusinessDay = (date: Date | string): boolean => {
    const targetDate = dayjs(date).toDate()

    // 土日チェック
    const dayOfWeek = targetDate.getDay()
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      return false
    }

    // 日本の祝日チェック
    const dateString = dayjs(targetDate).format('YYYY-MM-DD')

    return !HolidayJp.isHoliday(new Date(dateString))
  }

  /**
   * 指定された日付から指定された営業日数後の日付を取得
   * @param startDate 開始日
   * @param businessDaysToAdd 追加する営業日数
   * @returns 計算後の日付
   */
  const addBusinessDays = (
    startDate: Date | string,
    businessDaysToAdd: number
  ): Date => {
    const currentDate = dayjs(startDate).toDate()
    let addedDays = 0

    while (addedDays < businessDaysToAdd) {
      currentDate.setDate(currentDate.getDate() + 1)

      if (isBusinessDay(currentDate)) {
        addedDays++
      }
    }

    return currentDate
  }

  /**
   * 指定された日付から指定された営業日数前の日付を取得
   * @param startDate 開始日
   * @param businessDaysToSubtract 減算する営業日数
   * @returns 計算後の日付
   */
  const subtractBusinessDays = (
    startDate: Date | string,
    businessDaysToSubtract: number
  ): Date => {
    const currentDate = dayjs(startDate).toDate()
    let subtractedDays = 0

    while (subtractedDays < businessDaysToSubtract) {
      currentDate.setDate(currentDate.getDate() - 1)

      if (isBusinessDay(currentDate)) {
        subtractedDays++
      }
    }

    return currentDate
  }

  /**
   * 指定された日付が営業日でない場合、次の営業日を取得
   * @param date 基準日
   * @returns 次の営業日
   */
  const getNextBusinessDay = (date: Date | string): Date => {
    const currentDate = dayjs(date).toDate()

    while (!isBusinessDay(currentDate)) {
      currentDate.setDate(currentDate.getDate() + 1)
    }

    return currentDate
  }

  /**
   * 指定された日付が営業日でない場合、前の営業日を取得
   * @param date 基準日
   * @returns 前の営業日
   */
  const getPreviousBusinessDay = (date: Date | string): Date => {
    const currentDate = dayjs(date).toDate()

    while (!isBusinessDay(currentDate)) {
      currentDate.setDate(currentDate.getDate() - 1)
    }

    return currentDate
  }

  /**
   * 支払予定日を計算する（支払日が休日の場合は前営業日）
   * @param paymentDate 支払日
   * @returns 支払予定日（YYYY-MM-DD形式）
   */
  const calculatePaymentDueDate = (paymentDate: Date | string): string => {
    const baseDate = dayjs(paymentDate).toDate()

    // 営業日でない場合は前の営業日にする
    let dueDate = baseDate
    if (!isBusinessDay(dueDate)) {
      dueDate = getPreviousBusinessDay(dueDate)
    }

    return dayjs(dueDate).format('YYYY-MM-DD')
  }

  return {
    isBusinessDay,
    addBusinessDays,
    subtractBusinessDays,
    getNextBusinessDay,
    getPreviousBusinessDay,
    calculatePaymentDueDate,
  }
}
