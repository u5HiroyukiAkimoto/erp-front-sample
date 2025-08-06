import type { LocationQuery } from 'vue-router'
import dayjs from 'dayjs'
import type {
  SearchConditions,
  Status,
} from '@/components/containers/reports/types/search'
// import type { GetReportsParams } from '@/stores/reports/edit/types/api'
import type { GetReportsParams } from '@/stores/reports/types/api'
// keyof GetOrdersParams

export const useReportsSearchQuery = () => {
  // APIクエリパラメータキーからSearchReportsキーへのマッピング
  const apiToSearchMap: Record<keyof GetReportsParams, keyof SearchConditions> =
    {
      'target-month': 'targetMonth',
      code: 'code',
      'site-id': 'siteId',
      status: 'status',
    }
  console.log('apiToSearchMap', apiToSearchMap)

  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // URLクエリのキーを反復処理
    for (const queryApiKey in query) {
      if (Object.prototype.hasOwnProperty.call(query, queryApiKey)) {
        // APIキーをSearchOrdersのキーにマッピング
        const searchConditionKey =
          apiToSearchMap[queryApiKey as keyof GetReportsParams]

        if (
          searchConditionKey &&
          Object.prototype.hasOwnProperty.call(
            searchConditions.value,
            searchConditionKey
          )
        ) {
          const rawValue = query[queryApiKey]
          // 値がnullまたはundefinedの場合はスキップ
          if (rawValue === null || rawValue === undefined) {
            continue
          }

          // 後続の解析のために値を文字列に強制変換
          if (searchConditionKey === 'status') {
            // ✅ TypeScript は key === 'status' の場合のみ status と推論する
            searchConditions.value[searchConditionKey] = rawValue as Status
          } else {
            // それ以外は文字列として扱う
            searchConditions.value[searchConditionKey] = String(rawValue)
          }
        }
      }
    }
  }

  // ヘルパー関数：日付値のフォーマット
  const formatDateValue = (
    value: string | Date | undefined
  ): string | undefined => {
    return value ? dayjs(value).format('YYYY-MM') : undefined
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const baseData: GetReportsParams = {
      'target-month':
        formatDateValue(searchConditions.targetMonth) || undefined,
      code: searchConditions.code,
      'site-id': searchConditions.siteId,
      status: searchConditions.status,
    }

    const filtered = Object.fromEntries(
      Object.entries(baseData).filter(([, value]) => {
        return value !== '' && value !== null && value !== undefined
      })
    )

    return new URLSearchParams(
      Object.entries(filtered).reduce((acc, [key, value]) => {
        acc[key] = String(value)
        return acc
      }, {} as Record<string, string>)
    ).toString()
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}
