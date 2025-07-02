/**
 * テーブルのページング機能を提供するcomposable
 */
export default function useTablePagination(totalItems: Ref<number>) {
  // ページングテキストを生成
  const pageText = (page: number, itemsPerPage: number) => {
    return `全${totalItems.value}件中 ${
      totalItems.value === 0 ? 0 : (page - 1) * itemsPerPage + 1
    }件〜${Math.min(page * itemsPerPage, totalItems.value)}件表示`
  }

  return {
    pageText,
  }
}
