export const PER_PAGE_OPTIONS = [5, 10, 25, 50, 100, 200] as const

export const ORDER_TABLE_HEADERS = [
  {
    title: 'オーダーID/物件ID',
    value: 'code',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'サイトID',
    value: 'siteId',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'プロジェクト名',
    value: 'projectName',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '工事名',
    value: 'name',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '入金データ',
    value: 'creditsCount',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
    cellProps: { class: 'justify-center' },
  },
  {
    title: '出金データ',
    value: 'debitsCount',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
    cellProps: { class: 'justify-center' },
  },
] as const

export const ORDER_CSV_TABLE_HEADERS = [
  {
    title: 'オーダーID/物件ID',
    value: 'code',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'サイトID',
    value: 'siteId',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'プロジェクト名',
    value: 'projectName',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '工事名',
    value: 'name',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
] as const
