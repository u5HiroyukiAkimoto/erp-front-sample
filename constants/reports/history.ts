// 入出金履歴テーブルのヘッダー定義
export const TRANSACTION_HISTORY_HEADERS = [
  { title: '種別', key: 'type', sortable: true, width: '100px' },
  { title: '取引先名', key: 'supplierName', sortable: true },
  {
    title: '金額（税別）',
    key: 'amountPreTax',
    sortable: true,
    width: '150px',
  },
  { title: '区分', key: 'categoryName', sortable: true },
  { title: '該当月', key: 'month', sortable: true, width: '120px' },
]
