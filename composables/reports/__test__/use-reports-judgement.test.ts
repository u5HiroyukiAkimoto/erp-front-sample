import { describe, it, expect } from 'vitest'
import {
  useReportsJudgement,
  type ReportsLikeForJudgement,
} from '~/composables/reports/use-reports-judgement'

const base: ReportsLikeForJudgement = {
  salesAmount: 0,
  outsourcingCost: 0,
  materialCost: 0,
  outsourcingCumulative: 0,
  materialCumulative: 0,
  profitMargin: 0,
}

describe('useReportsJudgement', () => {
  const { isWipReport, isReportSelectable } = useReportsJudgement()

  it('条件(1)売上0, (2)当月コストあり, (4)差益0 -> 仕掛=true', () => {
    const r: ReportsLikeForJudgement = {
      ...base,
      outsourcingCost: 1000,
    }
    expect(isWipReport(r)).toBe(true)
    expect(isReportSelectable(r)).toBe(false)
  })

  it('条件(1)売上0, (3)累計コストあり, (4)差益0 -> 仕掛=true', () => {
    const r: ReportsLikeForJudgement = {
      ...base,
      outsourcingCumulative: 2000,
    }
    expect(isWipReport(r)).toBe(true)
  })

  it('売上がある場合は仕掛=false', () => {
    const r: ReportsLikeForJudgement = {
      ...base,
      salesAmount: 5000,
      outsourcingCost: 1000,
      profitMargin: 1000,
    }
    expect(isWipReport(r)).toBe(false)
    expect(isReportSelectable(r)).toBe(true)
  })

  it('差益がある場合は仕掛=false', () => {
    const r: ReportsLikeForJudgement = {
      ...base,
      outsourcingCost: 1000,
      profitMargin: 1,
    }
    expect(isWipReport(r)).toBe(false)
  })

  it('コストが当月も累計も無い場合は(2||3)不成立 -> 仕掛=false', () => {
    const r: ReportsLikeForJudgement = {
      ...base,
      // all zero
    }
    expect(isWipReport(r)).toBe(false)
  })
})
