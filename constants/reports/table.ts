export const REPORTS_TABLE_HEADERS = [
  {
    title: '完成/未成',
    value: 'isDone',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'オーダーID/物件ID',
    value: 'orderId',
    sortable: true,
    headerProps: { class: '!bg-primary-ldark' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'orderName',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
    cellProps: { class: 'text-nowrap' },
  },
  // Keyが一時的に入れた仮キーの為、注意
  {
    title: '売上金額(税別)',
    value: 'salesAmount',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-ldark' },
  },
  {
    title: '外注費',
    align: 'center',
    headerProps: {
      class:
        '!bg-primary-light !border-l border-gray-300 !border-separate !left-auto',
    },
    children: [
      {
        title: '当月発生',
        value: 'outsourcingCost',
        sortable: true,
        headerProps: {
          class: '!bg-primary-light !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '累計',
        value: 'outsourcingCumulative',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '未払',
        value: 'outsourcingUnpaid',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
    ],
  },
  {
    title: '材料費',
    align: 'center',
    headerProps: {
      class:
        '!bg-primary-ldark !border-l border-gray-300 !border-separate !left-auto',
    },
    children: [
      {
        title: '当月発生',
        value: 'materialCost',
        sortable: true,
        headerProps: {
          class: '!bg-primary-ldark !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '累計',
        value: 'materialCumulative',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark' },
      },
      {
        title: '未払',
        value: 'materialUnpaid',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark' },
      },
    ],
  },
  {
    title: '更新日時',
    value: 'updatedAt',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '備考',
    value: 'remarks',
    sortable: true,
    headerProps: { class: '!bg-primary-ldark' },
  },
] as const
