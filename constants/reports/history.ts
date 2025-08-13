// 入出金履歴テーブルのヘッダー定義
export const TRANSACTION_HISTORY_HEADERS = [
  {
    title: '種別',
    key: 'type',
    width: '100px',
    align: 'center' as const,
  },
  {
    title: '取引先名',
    key: 'supplierName',
    align: 'center' as const,
  },
  {
    title: '金額（税別）',
    key: 'amountPreTax',
    width: '150px',
    align: 'center' as const,
  },
  {
    title: '区分',
    key: 'categoryName',
    align: 'center' as const,
  },
  {
    title: '該当月',
    key: 'month',
    width: '120px',
    align: 'center' as const,
  },
]
