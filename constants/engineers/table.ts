export const ENGINEER_TABLE_HEADERS = [
  {
    title: '技術者ID',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '技術者名',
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
    cellProps: { class: 'text-center' },
  },
] as const
