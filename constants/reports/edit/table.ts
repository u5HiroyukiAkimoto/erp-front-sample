export const REPORTS_EDIT_TABLE_HEADERS = [
  {
    title: 'ステータス',
    value: 'status',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'orderName',
    headerProps: { class: '!bg-primary-ldark text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '売上金額（税別）',
    value: 'salesAmount',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '外注費',
    value: 'subcontractorCost',
    align: 'center',
    headerProps: { class: '!bg-primary-ldark text-nowrap' },
    cellProps: { class: 'text-nowrap' },
    children: [
      {
        title: '当月発生',
        value: 'subcontractingCostMonthly',
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '累計',
        value: 'subcontractingCostCumulative',
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '未払',
        value: 'subcontractingCostUnpaid',
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
    ],
  },
  {
    title: '材料費',
    value: 'materialCost',
    align: 'center',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
    children: [
      {
        title: '当月発生',
        value: 'materialCostMonthly',
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '累計',
        value: 'materialCostCumulative',
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '未払',
        value: 'materialCostUnpaid',
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
    ],
  },
  {
    title: '差益',
    value: 'profitMargin',
    headerProps: { class: '!bg-primary-ldark text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
] as const
