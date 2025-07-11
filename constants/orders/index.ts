/**
 * order_status_idの値
 * PRE: 工事前 id 1
 * WORKING: 工事中 id 2
 * DONE: 完成 id 3
 */
export const CONSTRUCTION_STATUS_OPTIONS = [
  {
    label: '工事前',
    value: 1,
  },
  {
    label: '工事中',
    value: 2,
  },
  {
    label: '完成',
    value: 3,
  },
]

export const SB_RELATED_WORK_OPTIONS = [
  {
    label: 'SB関連工事',
    value: true,
  },
  {
    label: 'SB非関連工事',
    value: false,
  },
]
