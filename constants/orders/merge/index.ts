export const TABLE_HEADERS = [
  {
    title: '種別',
    value: 'type',
    sortable: true,
  },
  {
    title: 'オーダーID',
    value: 'code',
    sortable: true,
  },
  {
    title: 'サイトID',
    value: 'siteCode',
    sortable: true,
  },
  {
    title: 'プロジェクト名',
    value: 'project',
    sortable: true,
    color: 'primary',
  },
  {
    title: '部門',
    value: 'department',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '取引先',
    value: 'supplierName',
    sortable: true,
  },
  {
    title: '工事名',
    value: 'constructionName',
    sortable: true,
  },
  {
    title: '金額(税別)',
    value: 'invoiceAmountPreTax',
    sortable: true,
  },
  {
    title: '計上日',
    value: 'recordingDate',
    sortable: true,
  },
] as const
