export const REPORTS_EDIT_TABLE_HEADERS = [
  {
    title: 'ステータス',
    value: 'isDone',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'constructionName',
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
    value: 'outsourcingCost',
    align: 'center',
    headerProps: { class: '!bg-primary-ldark text-nowrap' },
    cellProps: { class: 'text-nowrap' },
    children: [
      {
        title: '当月',
        value: 'outsourcingCost',
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '累計',
        value: 'outsourcingCumulative',
        headerProps: { class: '!bg-primary-ldark text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '未払',
        value: 'outsourcingUnpaid',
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
        title: '当月',
        value: 'materialCost',
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '累計',
        value: 'materialCumulative',
        headerProps: { class: '!bg-primary-light text-nowrap' },
        cellProps: { class: 'text-nowrap' },
      },
      {
        title: '未払',
        value: 'materialUnpaid',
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
    title: '計上日',
    value: 'recordingDate',
    headerProps: { class: '!bg-primary-light text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    headerProps: { class: '!bg-primary-ldark text-nowrap' },
    cellProps: { class: 'text-nowrap' },
  },
] as const
