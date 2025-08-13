import dayjs from 'dayjs'
import HolidayJp from '@holiday-jp/holiday_jp'

/**
 * 日付・営業日関連ユーティリティ composable
 *
 * 提供機能:
 *  - 営業日判定 (土日 + 日本の祝日除外)
 *  - 前後営業日の検索 / 営業日加減算
 *  - 支払予定日の算出 (休日調整)
 *
 * 注意:
 *  - タイムゾーンは実行環境のローカル (JST 前提運用を想定) を使用
 *  - 祝日判定は holiday_jp ライブラリに依存
 */
export const useDateUtils = () => {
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
    let currentDate = dayjs(startDate)
    let addedDays = 0

    while (addedDays < businessDaysToAdd) {
      currentDate = currentDate.add(1, 'day')

      if (isBusinessDay(currentDate.toDate())) {
        addedDays++
      }
    }

    return currentDate.toDate()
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
    let currentDate = dayjs(startDate)
    let subtractedDays = 0

    while (subtractedDays < businessDaysToSubtract) {
      currentDate = currentDate.subtract(1, 'day')

      if (isBusinessDay(currentDate.toDate())) {
        subtractedDays++
      }
    }

    return currentDate.toDate()
  }

  /**
   * 指定された日付が営業日でない場合、次の営業日を取得
   * @param date 基準日
   * @returns 次の営業日
   */
  const getNextBusinessDay = (date: Date | string): Date => {
    let currentDate = dayjs(date)

    while (!isBusinessDay(currentDate.toDate())) {
      currentDate = currentDate.add(1, 'day')
    }

    return currentDate.toDate()
  }

  /**
   * 指定された日付が営業日でない場合、前の営業日を取得
   * @param date 基準日
   * @returns 前の営業日
   */
  const getPreviousBusinessDay = (date: Date | string): Date => {
    let currentDate = dayjs(date)

    while (!isBusinessDay(currentDate.toDate())) {
      currentDate = currentDate.subtract(1, 'day')
    }

    return currentDate.toDate()
  }

  /**
   * 支払予定日を計算する（支払日が休日の場合は前営業日）
   * @param paymentDate 支払日
   * @returns 支払予定日（YYYY-MM-DD形式）
   */
  const calculatePaymentDueDate = (paymentDate: Date | string): string => {
    let baseDate = dayjs(paymentDate)

    // 営業日でない場合は前の営業日にする
    if (!isBusinessDay(baseDate.toDate())) {
      baseDate = dayjs(getPreviousBusinessDay(baseDate.toDate()))
    }

    return baseDate.format('YYYY-MM-DD')
  }

  /**
   * 支払先の支払日設定に基づいて支払予定日を計算
   * @param paymentDay 支払日（1-31）
   * @returns 支払予定日（YYYY-MM-DD形式）
   */
  const calculatePaymentDate = (paymentDay: number): string => {
    const today = dayjs()
    let paymentDate: dayjs.Dayjs

    // 末日払いの場合（31日指定など）
    if (paymentDay >= 28) {
      // 当月の最終日を取得
      const endOfCurrentMonth = today.endOf('month')
      const adjustedPaymentDay = Math.min(paymentDay, endOfCurrentMonth.date())
      paymentDate = today.date(adjustedPaymentDay)

      // 支払日が過去の場合は来月にする
      if (
        paymentDate.isBefore(today, 'day') ||
        paymentDate.isSame(today, 'day')
      ) {
        const endOfNextMonth = today.add(1, 'month').endOf('month')
        const nextPaymentDay = Math.min(paymentDay, endOfNextMonth.date())
        paymentDate = today.add(1, 'month').date(nextPaymentDay)
      }
    } else {
      // 通常の日付の場合
      paymentDate = today.date(paymentDay)

      // 支払日が過去の場合は来月にする
      if (
        paymentDate.isBefore(today, 'day') ||
        paymentDate.isSame(today, 'day')
      ) {
        paymentDate = paymentDate.add(1, 'month')
      }
    }

    // 支払予定日を計算（休日の場合は前営業日）
    return calculatePaymentDueDate(paymentDate.toDate())
  }

  return {
    // 営業日関連
    isBusinessDay,
    addBusinessDays,
    subtractBusinessDays,
    getNextBusinessDay,
    getPreviousBusinessDay,
    calculatePaymentDueDate,
    // 支払予定日計算
    calculatePaymentDate,
  }
}
