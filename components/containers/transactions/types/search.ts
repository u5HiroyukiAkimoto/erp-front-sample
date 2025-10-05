import type { CategoryName } from '@/components/containers/transactions/types'

export type Tabs = 'all' | 'credits' | 'debits'

export type SearchConditions = {
  tab: Tabs
  branchCode: string
  departmentId: number | null
  projectName: string
  orderIds: number[] | null
  siteIds: number[] | null
  supplierId: number | null
  orderName: string
  recordingStart: string | Date
  recordingEnd: string | Date
  categoryName: CategoryName | string
  isSbRelated: boolean | null
  debitsDate: string | Date
  amountMin: number | null
  amountMax: number | null
  // paymentMethod removed for debit searches
  remarks: string
  createdStart: string | Date
  createdEnd: string | Date
}
