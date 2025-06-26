export const TABLE_HEADERS = [
  {
    title: '種別',
    value: 'type',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'オーダーID',
    value: 'code',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'サイトID',
    value: 'siteId',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'プロジェクト名',
    value: 'project',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '部門',
    value: 'department',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '取引先',
    value: 'supplierName',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '工事名',
    value: 'constructionName',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '金額(税別)',
    value: 'invoiceAmountPreTax',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: '計上日',
    value: 'recordingDate',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
] as const
