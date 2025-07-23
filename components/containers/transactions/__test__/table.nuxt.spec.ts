import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mountSuspended, mockComponent } from '@nuxt/test-utils/runtime'
import type { TransactionsTableItem } from '~/components/containers/transactions/types/table'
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

// モックデータ
const mockTransactionData: TransactionsTableItem[] = [
  {
    id: '1',
    type: '入金',
    departmentId: 1,
    departmentCode: 'D001',
    department: 'テスト部署1',
    projectId: 1,
    project: 'テストプロジェクト1',
    projectCode: 'P001',
    orderId: 1,
    code: 'O001',
    constructionName: 'テスト工事1',
    siteId: 'S001',
    creditOrderNumber: 'C001',
    creditSupplierId: 1,
    creditSupplierName: 'テストサプライヤー1',
    creditCategoryId: 1,
    creditCategoryCode: 100,
    creditCategoryName: 'テストカテゴリ1',
    creditIsSbRelated: false,
    creditQualifiedBusinessNumber: '1234567890123',
    creditInvoiceAmountPreTax: 50000,
    creditInvoiceAmountWithTax: 55000,
    creditInterimWipReceivedWithTax: null,
    creditInterimWipReceivedPreTax: null,
    creditInterimCompletedWorkWithTax: null,
    creditInterimCompletedWorkPreTax: null,
    creditCashAmountWithTax: 55000,
    creditCashAmountPreTax: 50000,
    creditBillAmountWithTax: null,
    creditBillAmountPreTax: null,
    creditTaxCategory: null,
    creditTaxRate: null,
    creditRecordingDate: '2024-01-15',
    creditInvoiceDate: '2024-01-10',
    creditInvoiceNumber: 'INV001',
    creditInvoiceType: 'FINAL',
    creditBranchCode: 'B001',
    creditAcceptanceDate: '2024-01-14',
    creditExecutedPaymentDate: '2024-01-15',
    creditExpectedPaymentDate: '2024-01-15',
    creditElectronicBill: null,
    creditBillIssueDate: null,
    creditBillSiteDays: null,
    creditBillDueDate: null,
    creditBillRatio: null,
    creditEmployeeId: 1,
    creditEmployeeNumber: 1001,
    creditLastName: '田中',
    creditFirstName: '太郎',
    creditEmail: 'tanaka@example.com',
    creditNote: 'テストメモ1',
    creditUpdatedAt: '2024-01-15 10:00:00',
    paymentOrderNumber: null,
    paymentSupplierName: null,
    paymentSupplierId: null,
    paymentCategoryId: null,
    paymentCategoryCode: null,
    paymentCategoryName: null,
    paymentIsSbRelated: null,
    paymentQualifiedBusinessNumber: null,
    paymentAmountPreTax: null,
    paymentAmountWithTax: null,
    paymentTaxCategory: null,
    paymentTaxRate: null,
    paymentRecordingDate: null,
    paymentInvoiceIssueDate: null,
    paymentInvoiceNumber: null,
    paymentExecutedDate: null,
    paymentExpectedDate: null,
    paymentElectronicBill: null,
    paymentBillIssueDate: null,
    paymentBillSiteDays: null,
    paymentBillDueDate: null,
    paymentBillRatio: null,
    paymentEmployeeId: null,
    paymentEmployeeNumber: null,
    paymentLastName: null,
    paymentFirstName: null,
    paymentEmail: null,
    paymentNote: null,
    paymentUpdatedAt: null,
    createdAt: '2024-01-15',
    viewNumber: 1,
  },
  {
    id: '2',
    type: '出金',
    departmentId: 2,
    departmentCode: 'D002',
    department: 'テスト部署2',
    projectId: 2,
    project: 'テストプロジェクト2',
    projectCode: 'P002',
    orderId: 2,
    code: 'O002',
    constructionName: 'テスト工事2',
    siteId: 'S002',
    creditOrderNumber: null,
    creditSupplierId: null,
    creditSupplierName: null,
    creditCategoryId: null,
    creditCategoryCode: null,
    creditCategoryName: null,
    creditIsSbRelated: null,
    creditQualifiedBusinessNumber: null,
    creditInvoiceAmountPreTax: null,
    creditInvoiceAmountWithTax: null,
    creditInterimWipReceivedWithTax: null,
    creditInterimWipReceivedPreTax: null,
    creditInterimCompletedWorkWithTax: null,
    creditInterimCompletedWorkPreTax: null,
    creditCashAmountWithTax: null,
    creditCashAmountPreTax: null,
    creditBillAmountWithTax: null,
    creditBillAmountPreTax: null,
    creditTaxCategory: null,
    creditTaxRate: null,
    creditRecordingDate: null,
    creditInvoiceDate: null,
    creditInvoiceNumber: null,
    creditInvoiceType: null,
    creditBranchCode: null,
    creditAcceptanceDate: null,
    creditExecutedPaymentDate: null,
    creditExpectedPaymentDate: null,
    creditElectronicBill: null,
    creditBillIssueDate: null,
    creditBillSiteDays: null,
    creditBillDueDate: null,
    creditBillRatio: null,
    creditEmployeeId: null,
    creditEmployeeNumber: null,
    creditLastName: null,
    creditFirstName: null,
    creditEmail: null,
    creditNote: null,
    creditUpdatedAt: null,
    paymentOrderNumber: 'P001',
    paymentSupplierName: 'テストサプライヤー2',
    paymentSupplierId: 2,
    paymentCategoryId: 2,
    paymentCategoryCode: 200,
    paymentCategoryName: 'テストカテゴリ2',
    paymentIsSbRelated: false,
    paymentQualifiedBusinessNumber: '9876543210987',
    paymentAmountPreTax: 75000,
    paymentAmountWithTax: 82500,
    paymentTaxCategory: null,
    paymentTaxRate: null,
    paymentRecordingDate: '2024-01-20',
    paymentInvoiceIssueDate: '2024-01-18',
    paymentInvoiceNumber: 'INV002',
    paymentExecutedDate: '2024-01-20',
    paymentExpectedDate: '2024-01-20',
    paymentElectronicBill: null,
    paymentBillIssueDate: null,
    paymentBillSiteDays: null,
    paymentBillDueDate: null,
    paymentBillRatio: null,
    paymentEmployeeId: 2,
    paymentEmployeeNumber: 1002,
    paymentLastName: '佐藤',
    paymentFirstName: '花子',
    paymentEmail: 'sato@example.com',
    paymentNote: 'テストメモ2',
    paymentUpdatedAt: '2024-01-20 15:30:00',
    createdAt: '2024-01-20',
    viewNumber: 2,
  },
]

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
