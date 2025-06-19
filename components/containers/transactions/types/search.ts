import type {
  CategoryName,
  InvoiceType,
} from '@/components/containers/transactions/types'

export type Tabs = 'all' | 'credits' | 'debits'

// FIXME: プロパティ名をAPIのパラメータベースに統一する
export type SearchConditions = {
  tab: Tabs
  branchName: string
  department: string
  projectName: string
  siteId: string
  orderId: number | null
  orderName: string
  workName: string
  supplierName: string
  dueDate: string | Date
  categoryName: CategoryName | string
  isSbRelated: boolean | null
  debitsDate: string | Date
  amountMin: number | null
  amountMax: number | null
  invoiceType: InvoiceType | string
  remarks: string
  startDate: string | Date
  endDate: string | Date
}

export type TabSpecificData = Partial<
  Pick<
    SearchConditions,
    'supplierName' | 'orderName' | 'debitsDate' | 'invoiceType'
  >
>
