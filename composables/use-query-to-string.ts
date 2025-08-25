/**
 * オブジェクト化されたクエリパラメータを API / ルータ送信用にシリアライズしやすい形へ整形する composable
 *
 * 機能:
 *  - 配列値をカンマ区切り文字列へ変換 (例: ['a','b'] -> 'a,b')
 *  - boolean / number / string はそのまま保持
 *  - 未指定 (undefined) の場合は undefined を返し呼び出し側でスキップ容易に
 */
export const useQueryToString = () => {
  /**
   * クエリオブジェクトを (配列 -> カンマ連結) 変換した浅いコピーを返す
   * @example
   * processedQuery({ status: ['OPEN','CLOSE'], page: 1 })
   * // => { status: 'OPEN,CLOSE', page: 1 }
   * @param query 変換対象クエリ
   * @returns 変換後クエリ (undefined 入力時は undefined)
   */
  const processedQuery = <T extends Record<string, unknown>>(
    query?: T
  ): Partial<Record<keyof T, string | number | boolean>> | undefined => {
    return query
      ? Object.entries(query).reduce((acc, [key, value]) => {
          acc[key as keyof T] = (
            Array.isArray(value) ? value.join(',') : value
          ) as string | number | boolean
          return acc
        }, {} as Partial<Record<keyof T, string | number | boolean>>)
      : undefined
  }

  return { processedQuery }
}
