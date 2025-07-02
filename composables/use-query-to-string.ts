export const useQueryToString = () => {
  const processedQuery = <T extends Record<string, unknown>>(
    query?: T
  ): Partial<Record<keyof T, string | number | boolean>> | undefined => {
    // 配列パラメータを適切に処理
    return query
      ? Object.entries(query).reduce((acc, [key, value]) => {
          // 配列の場合、カンマ区切りの文字列に変換
          acc[key as keyof T] = (
            Array.isArray(value) ? value.join(',') : value
          ) as string | number | boolean
          return acc
        }, {} as Partial<Record<keyof T, string | number | boolean>>)
      : undefined
  }

  return {
    processedQuery,
  }
}
