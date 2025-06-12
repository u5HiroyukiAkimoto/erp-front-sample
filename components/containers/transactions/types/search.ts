export type Tabs = 'all' | 'credit' | 'debits'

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
}
