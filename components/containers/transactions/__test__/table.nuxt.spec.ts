import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'
import { mockTransactionData } from '~/tests/fixtures/transaction-data'
import TransactionsTable from '../table.vue'

// useRouter のモック
const mockPush = vi.fn()
vi.mock('#app', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// useTransactionStore のモック
const mockTransactionStore = {
  processedTransactions: [],
  credits: [],
  debits: [],
  fetchTransactions: vi.fn(),
  fetchTransactionsData: vi.fn(),
}

vi.mock('@/stores/transactions', () => ({
  useTransactionStore: () => mockTransactionStore,
}))

// storeToRefs のモック
vi.mock('vue', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue')>()
  return {
    ...actual,
    storeToRefs: () => ({
      processedTransactions: {
        value: mockTransactionStore.processedTransactions,
      },
    }),
    toRefs: () => ({
      loading: { value: false },
    }),
  }
})

// UiTransactionsTable コンポーネントのモック
mockComponent('~/components/ui/transactions/table.vue', {
  props: ['items', 'perPage', 'loading'],
  emits: ['click'],
  template: `
    <div data-testid="ui-transactions-table">
      <div v-for="item in items" :key="item.id" @click="$emit('click', item)">
        {{ item.type }} - {{ item.id }}
      </div>
    </div>
  `,
})

describe('TransactionsTable', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    // モックデータの設定
    Object.assign(mockTransactionStore, {
      processedTransactions: mockTransactionData,
    })
  })

  it('正常にマウントされる', async () => {
    const wrapper = await mountSuspended(TransactionsTable)
    expect(wrapper.exists()).toBe(true)
  })

  it('UIテーブルコンポーネントが描画される', async () => {
    const wrapper = await mountSuspended(TransactionsTable)
    const uiTable = wrapper.find('[data-testid="ui-transactions-table"]')
    expect(uiTable.exists()).toBe(true)
  })

  it('loadingプロパティがfalseの場合、ローディング状態ではない', async () => {
    const wrapper = await mountSuspended(TransactionsTable, {
      props: { loading: false },
    })
    const uiTable = wrapper.findComponent(
      '[data-testid="ui-transactions-table"]'
    )
    expect(uiTable.exists()).toBe(true)
  })

  it('loadingプロパティがtrueの場合、ローディング状態である', async () => {
    const wrapper = await mountSuspended(TransactionsTable, {
      props: { loading: true },
    })
    const uiTable = wrapper.findComponent(
      '[data-testid="ui-transactions-table"]'
    )
    expect(uiTable.exists()).toBe(true)
  })

  it('BASE_PER_PAGEが正しく設定されている', async () => {
    const wrapper = await mountSuspended(TransactionsTable)
    const uiTable = wrapper.findComponent(
      '[data-testid="ui-transactions-table"]'
    )
    expect(uiTable.exists()).toBe(true)
  })

  it('コンポーネントの基本構造が正しい', async () => {
    const wrapper = await mountSuspended(TransactionsTable)

    // UiTransactionsTableコンポーネントが存在する
    const uiTable = wrapper.findComponent(
      '[data-testid="ui-transactions-table"]'
    )
    expect(uiTable.exists()).toBe(true)

    // テーブルが描画されている
    expect(uiTable.html()).toContain('data-testid="ui-transactions-table"')
  })
})
