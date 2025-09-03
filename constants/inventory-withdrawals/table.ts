export const PER_PAGE_OPTIONS = [5, 10, 25, 50, 100, 200] as const

export const INVENTORY_IMPORT_TABLE_HEADERS = [
  {
    title: '部署名',
    value: 'departmentAbbreviation',
    sortable: true,
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: 'オーダーID',
    value: 'orderId',
    sortable: true,
    color: 'primary',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'orderName',
    sortable: true,
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '出庫金額',
    value: 'amountPreTax',
    sortable: true,
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '科目',
    value: 'categoryId',
    sortable: true,
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    sortable: true,
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
] as const
