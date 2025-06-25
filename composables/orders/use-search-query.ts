import type { LocationQuery } from 'vue-router'
import type { SearchOrders } from '@/components/containers/orders/types/search'
import type { GetOrdersParams } from '@/stores/orders/types/api'
// keyof GetOrdersParams
export const useOrderSearchQuery = () => {
  // APIクエリパラメータキーからSearchOrdersキーへのマッピング
  const apiToSearchMap: Record<keyof GetOrdersParams, keyof SearchOrders> = {
    'department-id': 'departmentId',
    'project-name': 'projectName',
    'site-code': 'siteCode',
    code: 'code',
    name: 'name',
    'construction-status': 'constructionStatus',
    'manager-name': 'managerName',
  }

  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchOrders>
  ) => {
    // URLクエリのキーを反復処理
    for (const queryApiKey in query) {
      if (Object.prototype.hasOwnProperty.call(query, queryApiKey)) {
        // APIキーをSearchOrdersのキーにマッピング
        const searchConditionKey =
          apiToSearchMap[queryApiKey as keyof GetOrdersParams]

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

          // 値が配列の場合は最初の要素を使用し、それ以外の場合はそのまま使用
          const value = Array.isArray(rawValue) ? rawValue[0] : rawValue

          // 後続の解析のために値を文字列に強制変換
          const stringValue = String(value)

          // 型固有の変換
          if (searchConditionKey === 'departmentId') {
            // departmentIdは文字列として扱う（空文字列も有効）
            searchConditions.value[searchConditionKey] = stringValue
          } else {
            // その他の文字列プロパティのデフォルトケース
            searchConditions.value[searchConditionKey] = stringValue
          }
        }
      }
    }
  }

  const buildQueryParams = (searchConditions: SearchOrders) => {
    const baseData: GetOrdersParams = {
      'department-id': searchConditions.departmentId || undefined,
      'project-name': searchConditions.projectName || undefined,
      'site-code': searchConditions.siteCode || undefined,
      code: searchConditions.code || undefined,
      name: searchConditions.name || undefined,
      'construction-status': searchConditions.constructionStatus || undefined,
      'manager-name': searchConditions.managerName || undefined,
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
