export type Status = 'all' | 'finished' | 'unfinished'

// FIXME: プロパティ名をAPIのパラメータベースに統一する
export type SearchConditions = {
  targetMonth: Date
  code: string
  siteId: string
  status: Status
}
