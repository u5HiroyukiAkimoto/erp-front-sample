import dayjs from 'dayjs'
import type {
  TabSpecificData,
  SearchConditions,
  BaseTransactionSearchData,
} from '@/components/containers/transactions/types/search'

export const useTransactionSearchQuery = () => {
  const buildQueryParams = (searchConditions: SearchConditions) => {
    const baseData: BaseTransactionSearchData = {
      tab: searchConditions.tab,
      branchName: searchConditions.branchName,
      department: searchConditions.department,
      projectName: searchConditions.projectName,
      siteId: searchConditions.siteId,
      orderId: searchConditions.orderId,
      workName: searchConditions.workName,
      categoryName: searchConditions.categoryName,
      dueDate: searchConditions.dueDate,
      isSbRelated: searchConditions.isSbRelated,
      amountRange: [searchConditions.amountMin, searchConditions.amountMax],
      startDate: searchConditions.startDate,
      endDate: searchConditions.endDate,
      remarks: searchConditions.remarks,
    }

    let tabSpecificData: TabSpecificData = {}

    if (searchConditions.tab === 'credit') {
      tabSpecificData = {
        customerName: searchConditions.customerName,
      }
    } else if (searchConditions.tab === 'debits') {
      tabSpecificData = {
        orderName: searchConditions.orderName,
        debitsDate: searchConditions.debitsDate,
        invoiceType: searchConditions.invoiceType,
      }
    }

    const searchData = {
      ...baseData,
      ...tabSpecificData,
    }

    const filtered = Object.fromEntries(
      Object.entries(searchData).filter(([, value]) => {
        if (Array.isArray(value)) {
          return value.some(
            (item) => item !== '' && item !== null && item !== undefined
          )
        }
        return value !== '' && value !== null && value !== undefined
      })
    )

    return new URLSearchParams(
      Object.entries(filtered).reduce((acc, [key, value]) => {
        if (Array.isArray(value)) {
          if (key === 'amountRange') {
            if (
              value[0] !== '' &&
              value[0] !== null &&
              value[0] !== undefined
            ) {
              acc.amountMin = String(value[0])
            }
            if (
              value[1] !== '' &&
              value[1] !== null &&
              value[1] !== undefined
            ) {
              acc.amountMax = String(value[1])
            }
          } else if (key === 'createAt') {
            /**
             * 開始日：start-date で YYYY-MM-DD 形式
             * 終了日：end-date で YYYY-MM-DD 形式
             */
            acc['start-date'] = dayjs(value[0]).format('YYYY-MM-DD')
            acc['end-date'] = dayjs(value[1]).format('YYYY-MM-DD')
          } else {
            acc[key] = value.join(',')
          }
        } else if (value instanceof Date) {
          acc[key] = dayjs(value).format('YYYY-MM-DD')
        } else {
          acc[key] = String(value)
        }
        return acc
      }, {} as Record<string, string>)
    ).toString()
  }

  return {
    buildQueryParams,
  }
}
