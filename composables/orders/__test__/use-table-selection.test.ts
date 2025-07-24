import { describe, it, expect, beforeEach } from 'vitest'
import { ref } from 'vue'
import useTableSelection from '../use-table-selection'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

describe('useTableSelection', () => {
  let items: Ref<TableItem[]>
  let selected: Ref<TableItem['id'][] | undefined>

  const createMockItem = (
    id: string,
    type: '出金' | '入金' = '出金',
    invoiceAmountPreTax = 1000,
    isOffsetRecord = false
  ): TableItem =>
    ({
      id,
      type,
      invoiceAmountPreTax,
      isOffsetRecord,
      // その他の必要なプロパティを適宜追加
    } as TableItem)

  beforeEach(() => {
    items = ref([
      createMockItem('1', '出金', 1000, false),
      createMockItem('2', '出金', 2000, false),
      createMockItem('3', '入金', 1500, false),
      createMockItem('4', '出金', 0, false),
      createMockItem('5', '出金', 3000, true), // 相殺レコード
    ])
    selected = ref([])
  })

  describe('selectableItems', () => {
    it('選択可能なアイテムのみを返す（相殺レコード以外、出金、invoiceAmountPreTax > 0）', () => {
      const { selectableItems } = useTableSelection(items, selected)

      expect(selectableItems.value).toHaveLength(2)
      expect(selectableItems.value.map((item) => item.id)).toEqual(['1', '2'])
    })

    it('条件に該当するアイテムがない場合は空配列を返す', () => {
      items.value = [
        createMockItem('1', '入金', 1000, false),
        createMockItem('2', '出金', 0, false),
        createMockItem('3', '出金', 1000, true),
      ]

      const { selectableItems } = useTableSelection(items, selected)

      expect(selectableItems.value).toHaveLength(0)
    })
  })

  describe('isAllSelected', () => {
    it('選択可能なアイテムが全て選択されている場合はtrueを返す', () => {
      selected.value = ['1', '2']
      const { isAllSelected } = useTableSelection(items, selected)

      expect(isAllSelected.value).toBe(true)
    })

    it('一部のアイテムのみ選択されている場合はfalseを返す', () => {
      selected.value = ['1']
      const { isAllSelected } = useTableSelection(items, selected)

      expect(isAllSelected.value).toBe(false)
    })

    it('何も選択されていない場合はfalseを返す', () => {
      selected.value = []
      const { isAllSelected } = useTableSelection(items, selected)

      expect(isAllSelected.value).toBe(false)
    })

    it('selectedがundefinedの場合はfalseを返す', () => {
      selected.value = undefined
      const { isAllSelected } = useTableSelection(items, selected)

      expect(isAllSelected.value).toBe(false)
    })
  })

  describe('isIndeterminate', () => {
    it('一部のアイテムが選択されている場合はtrueを返す', () => {
      selected.value = ['1']
      const { isIndeterminate } = useTableSelection(items, selected)

      expect(isIndeterminate.value).toBe(true)
    })

    it('全てのアイテムが選択されている場合はfalseを返す', () => {
      selected.value = ['1', '2']
      const { isIndeterminate } = useTableSelection(items, selected)

      expect(isIndeterminate.value).toBe(false)
    })

    it('何も選択されていない場合はfalseを返す', () => {
      selected.value = []
      const { isIndeterminate } = useTableSelection(items, selected)

      expect(isIndeterminate.value).toBe(false)
    })
  })

  describe('isDisplayCheckbox', () => {
    const { isDisplayCheckbox } = useTableSelection(items, selected)

    it('相殺レコードの場合はfalseを返す', () => {
      const item = createMockItem('1', '出金', 1000, true)
      expect(isDisplayCheckbox(item)).toBe(false)
    })

    it('出金でinvoiceAmountPreTaxが正の値の場合はtrueを返す', () => {
      const item = createMockItem('1', '出金', 1000, false)
      expect(isDisplayCheckbox(item)).toBe(true)
    })

    it('入金の場合はfalseを返す', () => {
      const item = createMockItem('1', '入金', 1000, false)
      expect(isDisplayCheckbox(item)).toBe(false)
    })

    it('出金でinvoiceAmountPreTaxが0の場合はfalseを返す', () => {
      const item = createMockItem('1', '出金', 0, false)
      expect(isDisplayCheckbox(item)).toBe(false)
    })
  })

  describe('isItemSelected', () => {
    it('選択されているアイテムの場合はtrueを返す', () => {
      selected.value = ['1', '2']
      const { isItemSelected } = useTableSelection(items, selected)

      const item = createMockItem('1')
      expect(isItemSelected(item)).toBe(true)
    })

    it('選択されていないアイテムの場合はfalseを返す', () => {
      selected.value = ['1']
      const { isItemSelected } = useTableSelection(items, selected)

      const item = createMockItem('2')
      expect(isItemSelected(item)).toBe(false)
    })

    it('selectedがundefinedの場合はfalseを返す', () => {
      selected.value = undefined
      const { isItemSelected } = useTableSelection(items, selected)

      const item = createMockItem('1')
      expect(isItemSelected(item)).toBe(false)
    })
  })

  describe('toggleSelectAll', () => {
    it('全選択されていない場合は全選択する', () => {
      selected.value = ['1']
      const { toggleSelectAll } = useTableSelection(items, selected)

      toggleSelectAll()
      expect(selected.value).toEqual(expect.arrayContaining(['1', '2']))
    })

    it('全選択されている場合は全解除する', () => {
      selected.value = ['1', '2']
      const { toggleSelectAll } = useTableSelection(items, selected)

      toggleSelectAll()
      expect(selected.value).toEqual([])
    })

    it('selectedがundefinedの場合は全選択する', () => {
      selected.value = undefined
      const { toggleSelectAll } = useTableSelection(items, selected)

      toggleSelectAll()
      expect(selected.value).toEqual(expect.arrayContaining(['1', '2']))
    })

    it('他の選択されたIDは保持する', () => {
      selected.value = ['1', 'other-id']
      const { toggleSelectAll } = useTableSelection(items, selected)

      // 全選択されていない状態から全選択に変更する場合、
      // 選択可能なアイテムのIDが追加される
      toggleSelectAll()
      expect(selected.value).toEqual(
        expect.arrayContaining(['1', 'other-id', '2'])
      )
      expect(selected.value).toHaveLength(3)
    })
  })

  describe('toggleItemSelection', () => {
    it('選択されていないアイテムを選択する', () => {
      selected.value = []
      const { toggleItemSelection } = useTableSelection(items, selected)

      const item = createMockItem('1')
      toggleItemSelection(item)
      expect(selected.value).toContain('1')
    })

    it('選択されているアイテムを選択解除する', () => {
      selected.value = ['1', '2']
      const { toggleItemSelection } = useTableSelection(items, selected)

      const item = createMockItem('1')
      toggleItemSelection(item)
      expect(selected.value).toEqual(['2'])
    })

    it('チェックボックスが表示されないアイテムは操作しない', () => {
      selected.value = []
      const { toggleItemSelection } = useTableSelection(items, selected)

      // 相殺レコード
      const item = createMockItem('1', '出金', 1000, true)
      toggleItemSelection(item)
      expect(selected.value).toEqual([])
    })

    it('selectedがundefinedの場合は初期化してから選択する', () => {
      selected.value = undefined
      const { toggleItemSelection } = useTableSelection(items, selected)

      const item = createMockItem('1')
      toggleItemSelection(item)
      expect(selected.value).toEqual(['1'])
    })
  })
})
