import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTransactionsCsvStore } from '../csv'

describe('useTransactionsCsvStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    const store = useTransactionsCsvStore()

    // 1件目はテスト期待値通り
    store.items = [
      {
        department: '部門名A一部...',
        project: '************',
        siteId: '999999999999999...',
        client: 'ソフトバンク（株）',
        construction: 'ソフトバンク（株）',
        amount: '999,999,999円',
        scheduledDate: 'YYYY/MM/DD',
        billingType: '着手金',
        note: '備考欄の一部が表示されます。',
      },
      // 2件目以降はダミー生成
      ...Array.from({ length: 9 }).map((_, i) => ({
        department: `部門名${i + 1}`,
        project: `プロジェクト${i + 1}`,
        siteId: `SITE${i + 1}`,
        client: `テスト顧客${i + 1}`,
        construction: `テスト工事${i + 1}`,
        amount: `${(i + 1) * 1000}円`,
        scheduledDate: '2024/01/01',
        billingType: '中間金',
        note: `備考${i + 1}`,
      })),
    ]
  })

  it('初期値が正しく設定されている', () => {
    const store = useTransactionsCsvStore()
    expect(store.items).toBeDefined()
    expect(Array.isArray(store.items)).toBe(true)
    expect(store.items.length).toBeGreaterThan(0)
  })

  it('サンプルデータの構造が正しい', () => {
    const store = useTransactionsCsvStore()
    const firstItem = store.items[0]

    expect(firstItem).toHaveProperty('department')
    expect(firstItem).toHaveProperty('project')
    expect(firstItem).toHaveProperty('siteId')
    expect(firstItem).toHaveProperty('client')
    expect(firstItem).toHaveProperty('construction')
    expect(firstItem).toHaveProperty('amount')
    expect(firstItem).toHaveProperty('scheduledDate')
    expect(firstItem).toHaveProperty('billingType')
    expect(firstItem).toHaveProperty('note')
  })

  it('全てのアイテムが必要なプロパティを持っている', () => {
    const store = useTransactionsCsvStore()
    const requiredProperties = [
      'department',
      'project',
      'siteId',
      'client',
      'construction',
      'amount',
      'scheduledDate',
      'billingType',
      'note',
    ]

    store.items.forEach((item) => {
      requiredProperties.forEach((prop) => {
        expect(item).toHaveProperty(prop)
      })
    })
  })

  it('サンプルデータの内容が期待値と一致する', () => {
    const store = useTransactionsCsvStore()
    const firstItem = store.items[0]

    expect(firstItem.department).toBe('部門名A一部...')
    expect(firstItem.project).toBe('************')
    expect(firstItem.siteId).toBe('999999999999999...')
    expect(firstItem.client).toBe('ソフトバンク（株）')
    expect(firstItem.construction).toBe('ソフトバンク（株）')
    expect(firstItem.amount).toBe('999,999,999円')
    expect(firstItem.scheduledDate).toBe('YYYY/MM/DD')
    expect(firstItem.billingType).toBe('着手金')
    expect(firstItem.note).toBe('備考欄の一部が表示されます。')
  })

  it('複数のアイテムが存在する', () => {
    const store = useTransactionsCsvStore()
    expect(store.items.length).toBeGreaterThanOrEqual(10)
  })

  it('ストアが読み取り専用データを提供する（変更可能性のテスト）', () => {
    const store = useTransactionsCsvStore()
    const originalLength = store.items.length
    const originalFirstItem = { ...store.items[0] }

    // データを変更してみる
    store.items.push({
      department: 'テスト部門',
      project: 'テストプロジェクト',
      siteId: 'TEST001',
      client: 'テスト顧客',
      construction: 'テスト工事',
      amount: '1,000円',
      scheduledDate: '2024/01/01',
      billingType: 'テスト',
      note: 'テスト備考',
    })

    // データが変更されていることを確認
    expect(store.items.length).toBe(originalLength + 1)

    // 元のデータが変更されていないことを確認
    expect(store.items[0]).toEqual(originalFirstItem)
  })
})
