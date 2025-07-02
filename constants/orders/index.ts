export const DEPARTMENT_OPTIONS = [
  {
    label: '全て',
    value: '',
  },
  {
    label: '営業部',
    value: '営業部',
  },
  {
    label: '技術部',
    value: '技術部',
  },
  {
    label: '管理部',
    value: '管理部',
  },
  {
    label: '総務部',
    value: '総務部',
  },
]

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

export const PER_PAGE_OPTIONS = [5, 10, 25, 50, 100, 200] as const
