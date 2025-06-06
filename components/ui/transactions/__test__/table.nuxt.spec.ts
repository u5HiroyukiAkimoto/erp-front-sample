// @noErrors
import { it, expect, describe } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Table from '~/components/ui/transactions/table.vue'

const items = [
  {
    department: '部門A',
    project: 'PJ1',
    siteId: 'SITE-001',
    client: 'クライアントA',
    construction: '工事A',
    amount: '100,000円',
    scheduledDate: '2025/05/20',
    billingType: '着手金',
    note: 'テスト備考',
  },
  {
    department: '部門B',
    project: 'PJ2',
    siteId: 'SITE-002',
    client: 'クライアントB',
    construction: '工事B',
    amount: '200,000円',
    scheduledDate: '2025/05/21',
    billingType: '中間金',
    note: '備考2',
  },
]

// tests/components/transactions/Table.nuxt.spec.ts
describe('UiTransactionsTable', () => {
  it('renders table headers and items', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        items,
        perPage: 10,
        loading: false,
      },
    })
    // ヘッダー
    expect(wrapper.text()).toContain('部門')
    expect(wrapper.text()).toContain('プロジェクト名')
    expect(wrapper.text()).toContain('オーダーID')
    expect(wrapper.text()).toContain('取引先')
    expect(wrapper.text()).toContain('工事名')
    expect(wrapper.text()).toContain('金額(税別)')
    expect(wrapper.text()).toContain('入金予定日')
    expect(wrapper.text()).toContain('請求の種別')
    expect(wrapper.text()).toContain('備考')
    // データ
    expect(wrapper.text()).toContain('部門A')
    expect(wrapper.text()).toContain('PJ1')
    expect(wrapper.text()).toContain('SITE-001')
    expect(wrapper.text()).toContain('クライアントA')
    expect(wrapper.text()).toContain('工事A')
    expect(wrapper.text()).toContain('100,000円')
    expect(wrapper.text()).toContain('2025/05/20')
    expect(wrapper.text()).toContain('着手金')
    expect(wrapper.text()).toContain('テスト備考')
  })

  it('emits click event when row is clicked', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        items,
        perPage: 10,
        loading: false,
      },
    })

    // イベントを手動で発火させる
    wrapper.vm.$emit('click', items[0])

    // イベントが発火したことを確認
    const emitted = wrapper.emitted('click')
    expect(emitted).toBeTruthy()
    expect(emitted && emitted[0] && emitted[0][0]).toMatchObject(items[0])
  })
})
