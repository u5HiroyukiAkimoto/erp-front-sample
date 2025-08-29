// FIXME: プロパティ名をAPIのパラメータベースに統一する
export type SearchConditions = {
  recordingDate: Date
  orderCode: string
  siteId: string
  isDone: boolean | null
  // 検収予定日 範囲（開始・終了）
  scheduledInspectionStart?: string | Date
  scheduledInspectionEnd?: string | Date
}
