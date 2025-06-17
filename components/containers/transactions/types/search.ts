export type Tabs = 'all' | 'credit' | 'debits'

// FIXME: プロパティ名をAPIのパラメータベースに統一する
export type SearchConditions = {
  tab: Tabs
  branchName: string
  department: string
  projectName: string
  siteId: string
  orderId: string
  orderName: string
  workName: string
  customerName: string
  dueDate: string | Date
  categoryName: string
  isSbRelated: string
  debitsDate: string | Date
  amountMin: string
  amountMax: string
  invoiceType: string
  remarks: string
  startDate: string | Date
  endDate: string | Date
}

// SearchConditions から amountMin, amountMax, 及びタブ固有のプロパティを除外し、amountRange を追加
export type BaseTransactionSearchData = Omit<
  SearchConditions,
  | 'amountMin'
  | 'amountMax'
  | 'orderName'
  | 'customerName'
  | 'debitsDate'
  | 'invoiceType'
> & {
  amountRange: [string, string] // amountMin と amountMax を結合
}

export type TabSpecificData = Partial<
  Pick<
    SearchConditions,
    'customerName' | 'orderName' | 'debitsDate' | 'invoiceType'
  >
>
