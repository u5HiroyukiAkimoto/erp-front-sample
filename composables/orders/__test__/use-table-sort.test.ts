import { describe, it, expect, beforeEach } from 'vitest'
import { ref } from 'vue'
import { useTableSort } from '../use-table-sort'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

describe('useTableSort', () => {
  let items: Ref<TableItem[]>

  const createMockItem = (
    id: string,
    type: '出金' | '入金',
    invoiceAmountPreTax: number,
    createdAt: string
  ): TableItem =>
    ({
      id,
      type,
      invoiceAmountPreTax,
      createdAt,
      // その他の必要なプロパティを適宜追加
    } as TableItem)

  beforeEach(() => {
    items = ref([])
  })

  describe('sortedItems', () => {
    it('入金が出金より先に並ぶ', () => {
      items.value = [
        createMockItem('1', '出金', 1000, '2023-01-01'),
        createMockItem('2', '入金', 1000, '2023-01-01'),
      ]

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value[0].type).toBe('入金')
      expect(sortedItems.value[1].type).toBe('出金')
    })

    it('同じタイプ内では正の値が負の値より先に並ぶ', () => {
      items.value = [
        createMockItem('1', '出金', -1000, '2023-01-01'),
        createMockItem('2', '出金', 1000, '2023-01-01'),
      ]

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value[0].invoiceAmountPreTax).toBe(1000)
      expect(sortedItems.value[1].invoiceAmountPreTax).toBe(-1000)
    })

    it('同じタイプ・同じ符号内では作成日が新しい順に並ぶ', () => {
      items.value = [
        createMockItem('1', '出金', 1000, '2023-01-01'),
        createMockItem('2', '出金', 1000, '2023-01-03'),
        createMockItem('3', '出金', 1000, '2023-01-02'),
      ]

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value[0].createdAt).toBe('2023-01-03')
      expect(sortedItems.value[1].createdAt).toBe('2023-01-02')
      expect(sortedItems.value[2].createdAt).toBe('2023-01-01')
    })

    it('複合的なソート条件が正しく適用される', () => {
      items.value = [
        createMockItem('1', '出金', -1000, '2023-01-03'), // 出金・負・新
        createMockItem('2', '入金', -2000, '2023-01-01'), // 入金・負・古
        createMockItem('3', '出金', 1500, '2023-01-02'), // 出金・正・中
        createMockItem('4', '入金', 2000, '2023-01-04'), // 入金・正・最新
        createMockItem('5', '入金', -1500, '2023-01-05'), // 入金・負・最新
      ]

      const { sortedItems } = useTableSort(items)

      // 期待される順序:
      // 1. 入金・正・最新 (id: 4)
      // 2. 入金・負・最新 (id: 5)
      // 3. 入金・負・古 (id: 2)
      // 4. 出金・正・中 (id: 3)
      // 5. 出金・負・新 (id: 1)

      expect(sortedItems.value.map((item) => item.id)).toEqual([
        '4',
        '5',
        '2',
        '3',
        '1',
      ])
    })

    it('0を正の値として扱う', () => {
      items.value = [
        createMockItem('1', '出金', -100, '2023-01-01'),
        createMockItem('2', '出金', 0, '2023-01-01'),
      ]

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value[0].invoiceAmountPreTax).toBe(0)
      expect(sortedItems.value[1].invoiceAmountPreTax).toBe(-100)
    })

    it('空配列の場合は空配列を返す', () => {
      items.value = []

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value).toEqual([])
    })

    it('単一アイテムの場合はそのまま返す', () => {
      const item = createMockItem('1', '入金', 1000, '2023-01-01')
      items.value = [item]

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value).toEqual([item])
    })

    it('元の配列は変更されない', () => {
      const originalItems = [
        createMockItem('1', '出金', 1000, '2023-01-01'),
        createMockItem('2', '入金', 1000, '2023-01-01'),
      ]
      items.value = [...originalItems]

      const { sortedItems } = useTableSort(items)

      // ソートされた配列を取得
      const sorted = sortedItems.value

      // 元の配列は変更されていない
      expect(items.value[0].type).toBe('出金')
      expect(items.value[1].type).toBe('入金')

      // ソートされた配列は正しく並んでいる
      expect(sorted[0].type).toBe('入金')
      expect(sorted[1].type).toBe('出金')
    })

    it('リアクティブに更新される', () => {
      items.value = [createMockItem('1', '出金', 1000, '2023-01-01')]

      const { sortedItems } = useTableSort(items)

      expect(sortedItems.value).toHaveLength(1)

      // アイテムを追加
      items.value.push(createMockItem('2', '入金', 1000, '2023-01-01'))

      expect(sortedItems.value).toHaveLength(2)
      expect(sortedItems.value[0].type).toBe('入金')
    })
  })
})
