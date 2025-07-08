export const PER_PAGE_OPTIONS = [5, 10, 25, 50, 100, 200] as const

export const EMPLOYEE_TABLE_HEADERS = [
  {
    title: '社員番号',
    value: 'employeeNumber',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '所属部署名',
    value: 'departmentName',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '役職',
    value: 'positionName',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '氏名',
    value: 'fullName',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'メールアドレス',
    value: 'email',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '権限グループ',
    value: 'authorityGroup',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'ステータス',
    value: 'status',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
] as const
