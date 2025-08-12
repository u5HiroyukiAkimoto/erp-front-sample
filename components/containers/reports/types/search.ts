// FIXME: プロパティ名をAPIのパラメータベースに統一する
export type SearchConditions = {
  recordingDate: Date
  orderCode: string
  siteId: string
  isDone: boolean | null
}
