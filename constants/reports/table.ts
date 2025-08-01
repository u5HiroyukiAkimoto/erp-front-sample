export const REPORTS_TABLE_HEADERS = [
  {
    text: '選択',
    value: 'checkbox',
    sortable: false,
  },
  {
    title: '完成/未成',
    value: 'type',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
  },
  {
    title: 'オーダーID/物件ID',
    value: 'key_2',
    sortable: true,
    headerProps: { class: '!bg-primary-ldark' },
    cellProps: { class: 'text-nowrap' },
  },
  {
    title: '工事名',
    value: 'key_3',
    sortable: true,
    headerProps: { class: '!bg-primary-light' },
    cellProps: { class: 'text-nowrap' },
  },
  // Keyが一時的に入れた仮キーの為、注意
  {
    title: '売上金額(税別)',
    value: 'key_4',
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
        value: 'key_5',
        sortable: true,
        headerProps: {
          class: '!bg-primary-light !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '累計',
        value: 'key_6',
        sortable: true,
        headerProps: { class: '!bg-primary-light' },
      },
      {
        title: '未払',
        value: 'key_7',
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
        value: 'key_8',
        sortable: true,
        headerProps: {
          class: '!bg-primary-ldark !border-l border-gray-300 !border-separate',
        },
        cellProps: { class: '!border-l border-gray-300 !border-separate' },
      },
      {
        title: '累計',
        value: 'key_9',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark' },
      },
      {
        title: '未払',
        value: 'key_10',
        sortable: true,
        headerProps: { class: '!bg-primary-ldark' },
      },
    ],
  },
  {
    title: '更新日時',
    value: 'key_11',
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
