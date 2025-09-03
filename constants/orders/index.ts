/**
 * order_status_idの値
 * PRE: 工事開始前 id 1
 * WORKING: 進行中 id 2
 * PAUSE: 中断（保留） id 3
 * DONE: 完了 id 4
 * CANCEL: 中止 id 5
 */
export const CONSTRUCTION_STATUS_OPTIONS = [
  {
    label: '工事開始前',
    value: 1,
  },
  {
    label: '進行中',
    value: 2,
  },
  {
    label: '中断（保留）',
    value: 3,
  },
  {
    label: '完了',
    value: 4,
  },
  {
    label: '中止',
    value: 5,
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
