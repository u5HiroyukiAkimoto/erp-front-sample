export const PROJECT_TABLE_HEADERS = [
  {
    title: 'プロジェクトID',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: 'プロジェクト名',
    value: 'name',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '粗利益率',
    value: 'grossProfitMargin',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '営業利益率',
    value: 'operatingProfitMargin',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '',
    value: 'edit',
    sortable: false,
    headerProps: { class: '!bg-primary-light text-center' },
    cellProps: { class: 'text-right' },
  },
] as const
