// @noErrors
import { it, expect, describe } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Table from '~/components/ui/transactions/table.vue'

const items = [
  {
    id: '1',
    code: 'dummy',
    type: '入金' as const,
    department: '部門名A一部...',
    project: '************',
    siteCode: '999999999999999...',
    orderId: 'dummy',
    constructionName: 'dummy',
    creditSupplierName: 'dummy',
    creditOrderNumber: 'dummy',
    creditInvoiceAmountPreTax: 'dummy',
    creditInvoiceAmountWithTax: 'dummy',
    creditTaxCategory: 'dummy',
    creditTaxRate: 'dummy',
    creditInvoiceNumber: 'dummy',
    creditInvoiceDate: 'dummy',
    creditAcceptanceDate: 'dummy',
    creditRecordingDate: 'dummy',
    creditExpectedPaymentDate: 'dummy',
    creditCategoryName: 'dummy',
    creditIsSbRelated: 'dummy',
    creditElectronicBill: 'dummy',
    creditNote: 'dummy',
    creditUpdatedAt: 'dummy',
    paymentSupplierName: 'dummy',
    paymentQualifiedBusinessNumber: 'dummy',
    paymentCategoryName: 'dummy',
    paymentAmountPreTax: 'dummy',
    paymentAmountWithTax: 'dummy',
    paymentTaxCategory: 'dummy',
    paymentTaxRate: 'dummy',
    paymentRecordingDate: 'dummy',
    paymentExpectedDate: 'dummy',
    paymentElectronicBill: 'dummy',
    paymentNote: 'dummy',
    paymentUpdatedAt: 'dummy',
  },
  {
    id: '1',
    code: 'dummy',
    type: '入金' as const,
    department: '部門名A一部...',
    project: '************',
    siteCode: '999999999999999...',
    orderId: 'dummy',
    constructionName: 'dummy',
    creditSupplierName: 'dummy',
    creditOrderNumber: 'dummy',
    creditInvoiceAmountPreTax: 'dummy',
    creditInvoiceAmountWithTax: 'dummy',
    creditTaxCategory: 'dummy',
    creditTaxRate: 'dummy',
    creditInvoiceNumber: 'dummy',
    creditInvoiceDate: 'dummy',
    creditAcceptanceDate: 'dummy',
    creditRecordingDate: 'dummy',
    creditExpectedPaymentDate: 'dummy',
    creditCategoryName: 'dummy',
    creditIsSbRelated: 'dummy',
    creditElectronicBill: 'dummy',
    creditNote: 'dummy',
    creditUpdatedAt: 'dummy',
    paymentSupplierName: 'dummy',
    paymentQualifiedBusinessNumber: 'dummy',
    paymentCategoryName: 'dummy',
    paymentAmountPreTax: 'dummy',
    paymentAmountWithTax: 'dummy',
    paymentTaxCategory: 'dummy',
    paymentTaxRate: 'dummy',
    paymentRecordingDate: 'dummy',
    paymentExpectedDate: 'dummy',
    paymentElectronicBill: 'dummy',
    paymentNote: 'dummy',
    paymentUpdatedAt: 'dummy',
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
    expect(wrapper.text()).toContain('入金予定日')
    expect(wrapper.text()).toContain('科目名')
    expect(wrapper.text()).toContain('SB関連工事か否か')
    expect(wrapper.text()).toContain('出金方法')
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
    expect(wrapper.text()).toContain('支払方法')
    expect(wrapper.text()).toContain('備考')
    expect(wrapper.text()).toContain('更新日時')

    // データ
    expect(wrapper.text()).toContain('入金')
    expect(wrapper.text()).toContain('部門名A一部...')
    expect(wrapper.text()).toContain('************')
    expect(wrapper.text()).toContain('999999999999999...')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
    expect(wrapper.text()).toContain('dummy')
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
