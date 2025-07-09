export type RollGroupData = {
  id: number | null // ロールグループID
  role: string // ロールグループ名
  hasRole: string[] // 適用ロール
}

type BaseAutoCompleteOption = {
  value: number
  label?: number
  title: string
}

export type departmentOption = BaseAutoCompleteOption
