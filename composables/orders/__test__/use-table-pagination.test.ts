import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import useTablePagination from '../use-table-pagination'

describe('useTablePagination', () => {
  describe('pageText', () => {
    it('アイテムが0件の場合、適切なテキストを返す', () => {
      const totalItems = ref(0)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(1, 10)
      expect(result).toBe('全0件中 0件〜0件表示')
    })

    it('1ページ目で全件数がページサイズより少ない場合', () => {
      const totalItems = ref(5)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(1, 10)
      expect(result).toBe('全5件中 1件〜5件表示')
    })

    it('1ページ目で全件数がページサイズと同じ場合', () => {
      const totalItems = ref(10)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(1, 10)
      expect(result).toBe('全10件中 1件〜10件表示')
    })

    it('1ページ目で全件数がページサイズより多い場合', () => {
      const totalItems = ref(25)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(1, 10)
      expect(result).toBe('全25件中 1件〜10件表示')
    })

    it('2ページ目の場合', () => {
      const totalItems = ref(25)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(2, 10)
      expect(result).toBe('全25件中 11件〜20件表示')
    })

    it('最後のページで件数が半端な場合', () => {
      const totalItems = ref(25)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(3, 10)
      expect(result).toBe('全25件中 21件〜25件表示')
    })

    it('totalItemsがリアクティブに変更される場合', () => {
      const totalItems = ref(10)
      const { pageText } = useTablePagination(totalItems)

      let result = pageText(1, 10)
      expect(result).toBe('全10件中 1件〜10件表示')

      // totalItemsを変更
      totalItems.value = 20
      result = pageText(1, 10)
      expect(result).toBe('全20件中 1件〜10件表示')
    })

    it('ページサイズが1の場合', () => {
      const totalItems = ref(5)
      const { pageText } = useTablePagination(totalItems)

      const result = pageText(3, 1)
      expect(result).toBe('全5件中 3件〜3件表示')
    })
  })
})
