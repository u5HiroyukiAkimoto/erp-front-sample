export const REPORTS_EDIT_TABLE_HEADERS = [
  {
    title: '建設業種ID',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '建設業種名',
    value: 'name',
    sortable: true,
    color: 'primary',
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
