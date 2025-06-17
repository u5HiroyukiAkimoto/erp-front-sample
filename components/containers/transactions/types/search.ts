import type {
  CategoryName,
  InvoiceType,
} from '@/components/containers/transactions/types'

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
  categoryName: CategoryName | string
  isSbRelated: boolean
  debitsDate: string | Date
  amountMin: number | null
  amountMax: number | null
  invoiceType: InvoiceType | string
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
  amountRange: [number | null, number | null] // amountMin と amountMax を結合
}

export type TabSpecificData = Partial<
  Pick<
    SearchConditions,
    'customerName' | 'orderName' | 'debitsDate' | 'invoiceType'
  >
>
