type BaseAutoCompleteOption = {
  value: number
  title: string
}

export const SB_RELATED_WORK_OPTIONS = [
  { label: 'SB関連工事', value: true },
  { label: 'SB非関連工事', value: false },
] as const

export type departmentOption = BaseAutoCompleteOption
