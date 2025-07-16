export const DEPARTMENT_TABLE_HEADERS = [
  {
    title: '部門コード',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '部門名',
    value: 'name',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '部門略称（表示用）',
    value: 'abbreviation',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '',
    value: 'edit',
    sortable: false,
    headerProps: { class: '!bg-primary-light text-center' },
    cellProps: { class: 'text-center' },
  },
] as const
