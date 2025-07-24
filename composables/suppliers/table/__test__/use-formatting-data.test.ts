import { describe, it, expect } from 'vitest'
import {
  useFormattingSupplierData,
  useTableSupplierFormatters,
} from '../use-formatting-data'

describe('useFormattingSupplierData', () => {
  const { accountTypeLabel, isInMutualAidLabel } = useFormattingSupplierData()

  describe('accountTypeLabel', () => {
    it('1の場合は「普通」を返す', () => {
      const result = accountTypeLabel(1)
      expect(result).toBe('普通')
    })

    it('2の場合は「当座」を返す', () => {
      const result = accountTypeLabel(2)
      expect(result).toBe('当座')
    })

    it('3の場合は「貯蓄」を返す', () => {
      const result = accountTypeLabel(3)
      expect(result).toBe('貯蓄')
    })

    it('4の場合は「定期」を返す', () => {
      const result = accountTypeLabel(4)
      expect(result).toBe('定期')
    })

    it('未定義の値の場合はデフォルトで「普通」を返す', () => {
      const result = accountTypeLabel(5)
      expect(result).toBe('普通')
    })

    it('0の場合はデフォルトで「普通」を返す', () => {
      const result = accountTypeLabel(0)
      expect(result).toBe('普通')
    })

    it('負の値の場合はデフォルトで「普通」を返す', () => {
      const result = accountTypeLabel(-1)
      expect(result).toBe('普通')
    })
  })

  describe('isInMutualAidLabel', () => {
    it('1の場合は「○」を返す', () => {
      const result = isInMutualAidLabel(1)
      expect(result).toBe('○')
    })

    it('2の場合は「✕」を返す', () => {
      const result = isInMutualAidLabel(2)
      expect(result).toBe('✕')
    })

    it('未定義の値の場合はデフォルトで「✕」を返す', () => {
      const result = isInMutualAidLabel(3)
      expect(result).toBe('✕')
    })

    it('0の場合はデフォルトで「✕」を返す', () => {
      const result = isInMutualAidLabel(0)
      expect(result).toBe('✕')
    })

    it('負の値の場合はデフォルトで「✕」を返す', () => {
      const result = isInMutualAidLabel(-1)
      expect(result).toBe('✕')
    })
  })
})

describe('useTableSupplierFormatters', () => {
  const { formatAccountType, formatIsInMutualAid } =
    useTableSupplierFormatters()

  describe('formatAccountType', () => {
    it('有効な値の場合は対応するラベルを返す', () => {
      expect(formatAccountType(1)).toBe('普通')
      expect(formatAccountType(2)).toBe('当座')
      expect(formatAccountType(3)).toBe('貯蓄')
      expect(formatAccountType(4)).toBe('定期')
    })

    it('0の場合は「-」を返す', () => {
      const result = formatAccountType(0)
      expect(result).toBe('-')
    })

    it('falsyな値の場合は「-」を返す', () => {
      // 0以外のfalsyな値をテスト
      expect(formatAccountType(NaN)).toBe('-')
    })

    it('truthyな値の場合はラベルを返す', () => {
      const result = formatAccountType(5)
      expect(result).toBe('普通') // デフォルト値
    })
  })

  describe('formatIsInMutualAid', () => {
    it('有効な値の場合は対応するラベルを返す', () => {
      expect(formatIsInMutualAid(1)).toBe('○')
      expect(formatIsInMutualAid(2)).toBe('✕')
    })

    it('0の場合は「-」を返す', () => {
      const result = formatIsInMutualAid(0)
      expect(result).toBe('-')
    })

    it('falsyな値の場合は「-」を返す', () => {
      expect(formatIsInMutualAid(NaN)).toBe('-')
    })

    it('truthyな値の場合はラベルを返す', () => {
      const result = formatIsInMutualAid(3)
      expect(result).toBe('✕') // デフォルト値
    })
  })
})
