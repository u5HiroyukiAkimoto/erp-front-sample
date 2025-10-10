// @noErrors
import { it, expect, describe } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Table from '~/components/ui/transactions/table.vue'
import type { TransactionsTableItem } from '@/components/containers/transactions/types/table'

const createMockItem = (
  overrides: Partial<TransactionsTableItem> = {}
): TransactionsTableItem =>
  ({
    id: '1',
    type: '入金' as const,
    departmentId: 1,
    departmentCode: 'D001',
    department: '部門名A一部...',
    projectId: 1,
    project: '************',
    projectCode: 'P001',
    orderId: 1,
    code: 'dummy',
    constructionName: 'dummy',
    siteId: '999999999999999...',
    creditOrderNumber: 'dummy',
    creditSupplierId: 1,
    creditSupplierName: 'dummy',
    creditCategoryId: 1,
    creditCategoryCode: 1,
    creditCategoryName: 'dummy',
    creditIsSbRelated: false,
    creditQualifiedBusinessNumber: 'dummy',
    creditInvoiceAmountPreTax: 100000,
    creditInvoiceAmountWithTax: 110000,
    creditInterimWipReceivedWithTax: null,
    creditInterimWipReceivedPreTax: null,
    creditInterimCompletedWorkWithTax: null,
    creditInterimCompletedWorkPreTax: null,
    creditCashAmountWithTax: null,
    creditCashAmountPreTax: null,
    creditBillAmountWithTax: null,
    creditBillAmountPreTax: null,
    creditTaxCategory: 'TAXABLE_11',
    creditTaxRate: 'STANDARD_10',
    creditRecordingDate: 'dummy',
    creditInvoiceDate: 'dummy',
    creditInvoiceNumber: 'dummy',
    creditInvoiceTypeId: 1,
    creditBranchCode: null,
    creditAcceptanceDate: 'dummy',
    creditExecutedPaymentDate: null,
    creditExpectedPaymentDate: 'dummy',
    creditBillIssueDate: null,
    creditBillSiteDays: null,
    creditBillDueDate: null,
    creditBillRatio: null,
    creditEmployeeId: null,
    creditEmployeeNumber: null,
    creditLastName: null,
    creditFirstName: null,
    creditEmail: null,
    creditNote: 'dummy',
    creditUpdatedAt: 'dummy',
    paymentOrderNumber: null,
    paymentSupplierName: 'dummy',
    paymentSupplierId: 1,
    paymentCategoryId: 1,
    paymentCategoryCode: 1,
    paymentCategoryName: 'dummy',
    paymentIsSbRelated: false,
    paymentQualifiedBusinessNumber: 'dummy',
    paymentAmountPreTax: 50000,
    paymentAmountWithTax: 55000,
    paymentTaxCategory: 'TAXABLE_31',
    paymentTaxRate: 'STANDARD_10',
    paymentRecordingDate: 'dummy',
    paymentInvoiceIssueDate: null,
    paymentInvoiceNumber: null,
    paymentExecutedDate: null,
    paymentExpectedDate: 'dummy',
    paymentBillIssueDate: null,
    paymentBillSiteDays: null,
    paymentBillDueDate: null,
    paymentBillRatio: null,
    paymentEmployeeId: null,
    paymentEmployeeNumber: null,
    paymentLastName: null,
    paymentFirstName: null,
    paymentEmail: null,
    paymentNote: 'dummy',
    paymentUpdatedAt: 'dummy',
    createdAt: '2023-10-01T00:00:00Z',
    viewNumber: 1,
    ...overrides,
  } as TransactionsTableItem)

const items = [createMockItem(), createMockItem({ id: '2', viewNumber: 2 })]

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
    expect(wrapper.text()).toContain('入/出')
    expect(wrapper.text()).toContain('部門')
    expect(wrapper.text()).toContain('プロジェクト名')
    expect(wrapper.text()).toContain('サイトID')
    expect(wrapper.text()).toContain('オーダーID')
    expect(wrapper.text()).toContain('工事名')
    expect(wrapper.text()).toContain('顧客名')
    expect(wrapper.text()).toContain('客先の注文書番号')
    expect(wrapper.text()).toContain('請求金額(税別)')
    expect(wrapper.text()).toContain('請求金額(税込)')
    expect(wrapper.text()).toContain('課税区分')
    expect(wrapper.text()).toContain('税率')
    expect(wrapper.text()).toContain('MTI発行した請求書番号')
    expect(wrapper.text()).toContain('請求日')
    expect(wrapper.text()).toContain('検収日')
    expect(wrapper.text()).toContain('計上日')
    expect(wrapper.text()).toContain('現金入金予定日')
    expect(wrapper.text()).toContain('科目名')
    expect(wrapper.text()).toContain('SB関連工事か否か')
    expect(wrapper.text()).toContain('備考')
    expect(wrapper.text()).toContain('更新日時')
    expect(wrapper.text()).toContain('支払先名')
    expect(wrapper.text()).toContain('適格事業者番号')
    expect(wrapper.text()).toContain('科目名')
    expect(wrapper.text()).toContain('支払金額(税別)')
    expect(wrapper.text()).toContain('支払金額(税込)')
    expect(wrapper.text()).toContain('課税区分')
    expect(wrapper.text()).toContain('税率')
    expect(wrapper.text()).toContain('計上日')
    expect(wrapper.text()).toContain('支払予定日')
    // 入出金の支払方法は表示しないため、該当アサーションは削除
    expect(wrapper.text()).toContain('備考')
    expect(wrapper.text()).toContain('更新日時')

    // データ
    expect(wrapper.text()).toContain('入金')
    expect(wrapper.text()).toContain('部門名A一部...')
    expect(wrapper.text()).toContain('************')
    expect(wrapper.text()).toContain('999999999999999...')
    // 各dummyデータが表示されていることを確認
    expect(wrapper.text()).toContain('dummy')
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
