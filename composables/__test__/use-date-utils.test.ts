import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import dayjs from 'dayjs'
import { useDateUtils } from '~/composables/use-date-utils'

// HolidayJpをモック化
vi.mock('@holiday-jp/holiday_jp', () => ({
  default: {
    isHoliday: vi.fn(),
  },
}))

const { default: HolidayJp } = await import('@holiday-jp/holiday_jp')

describe('useDateUtils', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const {
    isBusinessDay,
    addBusinessDays,
    subtractBusinessDays,
    getNextBusinessDay,
    getPreviousBusinessDay,
    calculatePaymentDueDate,
    calculatePaymentDate,
  } = useDateUtils()

  describe('isBusinessDay', () => {
    it('平日は営業日として判定される', () => {
      // 2024年1月2日（火曜日）
      const tuesday = new Date('2024-01-02')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      expect(isBusinessDay(tuesday)).toBe(true)
    })

    it('土曜日は営業日でないと判定される', () => {
      // 2024年1月6日（土曜日）
      const saturday = new Date('2024-01-06')

      expect(isBusinessDay(saturday)).toBe(false)
    })

    it('日曜日は営業日でないと判定される', () => {
      // 2024年1月7日（日曜日）
      const sunday = new Date('2024-01-07')

      expect(isBusinessDay(sunday)).toBe(false)
    })

    it('祝日は営業日でないと判定される', () => {
      // 2024年1月1日（元日・月曜日）
      const holiday = new Date('2024-01-01')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(true)

      expect(isBusinessDay(holiday)).toBe(false)
    })

    it('文字列形式の日付も処理できる', () => {
      const dateString = '2024-01-02'
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      expect(isBusinessDay(dateString)).toBe(true)
    })
  })

  describe('addBusinessDays', () => {
    it('営業日を正しく追加する', () => {
      // 2024年1月2日（火曜日）から3営業日後
      const startDate = new Date('2024-01-02')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = addBusinessDays(startDate, 3)
      const expected = new Date('2024-01-05') // 金曜日

      expect(dayjs(result).format('YYYY-MM-DD')).toBe(
        dayjs(expected).format('YYYY-MM-DD')
      )
    })

    it('週末をスキップして営業日を追加する', () => {
      // 2024年1月5日（金曜日）から1営業日後
      const startDate = new Date('2024-01-05')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = addBusinessDays(startDate, 1)
      const expected = new Date('2024-01-08') // 次の月曜日

      expect(dayjs(result).format('YYYY-MM-DD')).toBe(
        dayjs(expected).format('YYYY-MM-DD')
      )
    })
  })

  describe('subtractBusinessDays', () => {
    it('営業日を正しく減算する', () => {
      // 2024年1月5日（金曜日）から3営業日前
      const startDate = new Date('2024-01-05')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = subtractBusinessDays(startDate, 3)
      const expected = new Date('2024-01-02') // 火曜日

      expect(dayjs(result).format('YYYY-MM-DD')).toBe(
        dayjs(expected).format('YYYY-MM-DD')
      )
    })

    it('週末をスキップして営業日を減算する', () => {
      // 2024年1月8日（月曜日）から1営業日前
      const startDate = new Date('2024-01-08')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = subtractBusinessDays(startDate, 1)
      const expected = new Date('2024-01-05') // 前の金曜日

      expect(dayjs(result).format('YYYY-MM-DD')).toBe(
        dayjs(expected).format('YYYY-MM-DD')
      )
    })
  })

  describe('getNextBusinessDay', () => {
    it('営業日の場合はそのまま返す', () => {
      // 2024年1月2日（火曜日）
      const tuesday = new Date('2024-01-02')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = getNextBusinessDay(tuesday)

      expect(dayjs(result).format('YYYY-MM-DD')).toBe('2024-01-02')
    })

    it('土曜日の場合は次の月曜日を返す', () => {
      // 2024年1月6日（土曜日）
      const saturday = new Date('2024-01-06')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = getNextBusinessDay(saturday)

      expect(dayjs(result).format('YYYY-MM-DD')).toBe('2024-01-08')
    })
  })

  describe('getPreviousBusinessDay', () => {
    it('営業日の場合はそのまま返す', () => {
      // 2024年1月2日（火曜日）
      const tuesday = new Date('2024-01-02')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = getPreviousBusinessDay(tuesday)

      expect(dayjs(result).format('YYYY-MM-DD')).toBe('2024-01-02')
    })

    it('月曜日の場合は前の金曜日を返す', () => {
      // 2024年1月8日（月曜日）で、この日は営業日でない設定
      const monday = new Date('2024-01-08')
      vi.mocked(HolidayJp.isHoliday).mockImplementation((date) => {
        // 1月8日は祝日として扱う（成人の日）
        return dayjs(date).format('YYYY-MM-DD') === '2024-01-08'
      })

      const result = getPreviousBusinessDay(monday)

      expect(dayjs(result).format('YYYY-MM-DD')).toBe('2024-01-05')
    })
  })

  describe('calculatePaymentDueDate', () => {
    it('営業日の場合はそのまま返す', () => {
      // 2024年1月2日（火曜日）
      const tuesday = new Date('2024-01-02')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = calculatePaymentDueDate(tuesday)

      expect(result).toBe('2024-01-02')
    })

    it('土曜日の場合は前の金曜日を返す', () => {
      // 2024年1月6日（土曜日）
      const saturday = new Date('2024-01-06')
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)

      const result = calculatePaymentDueDate(saturday)

      expect(result).toBe('2024-01-05')
    })
  })

  describe('calculatePaymentDate', () => {
    beforeEach(() => {
      // 2024年1月15日（月曜日）を現在日時として設定
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2024-01-15'))
      vi.mocked(HolidayJp.isHoliday).mockReturnValue(false)
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('当月の支払日が未来の場合、当月の支払日を返す', () => {
      // 1月15日に25日払いを計算
      const result = calculatePaymentDate(25)

      expect(result).toBe('2024-01-25')
    })

    it('当月の支払日が過去の場合、来月の支払日を返す', () => {
      // 1月15日に10日払いを計算
      const result = calculatePaymentDate(10)

      expect(result).toBe('2024-02-09') // 2月10日が土曜日のため、前営業日の9日
    })

    it('末日払い（31日）の場合、月末日を返す', () => {
      // 1月15日に31日払いを計算（1月は31日まで）
      const result = calculatePaymentDate(31)

      expect(result).toBe('2024-01-31')
    })

    it('末日払い（30日）で2月の場合、2月末日を返す', () => {
      // 2024年2月15日に30日払いを計算
      vi.setSystemTime(new Date('2024-02-15'))

      const result = calculatePaymentDate(30)

      expect(result).toBe('2024-02-29') // 2024年はうるう年
    })
  })
})
