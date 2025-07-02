import type { CategoryName } from '@/components/containers/transactions/types'
import type { PaymentCategory } from '@/stores/transactions/types/api'

export type Tabs = 'all' | 'credits' | 'debits'

// FIXME: プロパティ名をAPIのパラメータベースに統一する
export type SearchConditions = {
  tab: Tabs
  branchCode: string
  departmentId: number | null
  projectName: string
  siteIds: number[] | null
  orderIds: number[] | null
  supplierId: number | null
  orderName: string
  recordingStart: string | Date
  recordingEnd: string | Date
  categoryName: CategoryName | string
  isSbRelated: boolean | null
  debitsDate: string | Date
  amountMin: number | null
  amountMax: number | null
  paymentMethod: PaymentCategory | null
  remarks: string
  createdStart: string | Date
  createdEnd: string | Date
}
