export const LOCATION_TABLE_HEADERS = [
  {
    title: '拠点コード',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '拠点名',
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
