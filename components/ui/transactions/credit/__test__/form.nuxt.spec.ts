// @noErrors
import { it, expect, describe } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Form from '~/components/ui/transactions/credit/form.vue'
import type {
  TransactionCreditFormData,
  OrderOption,
  SupplierOption,
} from '@/components/containers/transactions/types'

const mockOrders: OrderOption[] = [
  { title: 'オーダー1', value: 1 },
  { title: 'オーダー2', value: 2 },
]

const mockSuppliers: SupplierOption[] = [
  { title: '株式会社ABC', value: 1 },
  { title: '株式会社XYZ', value: 2 },
]

const createMockFormData = (
  overrides: Partial<TransactionCreditFormData> = {}
): TransactionCreditFormData => ({
  orderNumber: '',
  orderId: '',
  orderCode: '',
  supplierId: '',
  supplierName: '',
  constructionName: '',
  branchCode: '',
  taxCategory: null,
  qualifiedBusinessNumber: '',
  taxRate: 'STANDARD_10',
  amountWithTax: null,
  amountPreTax: null,
  invoiceTypeId: 1,
  invoiceNumber: '',
  invoiceDate: '',
  recordingDate: '',
  acceptanceDate: '',
  paymentMethod: [],
  expectedCreditDate: '',
  creditDate: '',
  cashCreditConfirmationDate: '',
  billRatio: 0,
  billIssueDate: '',
  siteData: null,
  billDueDate: '',
  billCreditConfirmationDate: '',
  interimWipReceivedWithTax: null,
  interimCompletedWorkWithTax: null,
  interimWipReceivedPreTax: null,
  interimCompletedWorkPreTax: null,
  cashAmountWithTax: null,
  billAmountWithTax: null,
  cashAmountPreTax: null,
  billAmountPreTax: null,
  remarks: '',
  categoryId: undefined,
  ...overrides,
})

describe('UiTransactionsCreditForm', () => {
  it('renders form fields correctly', async () => {
    const wrapper = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
      },
    })

    // 基本情報セクション
    expect(wrapper.text()).toContain('基本情報')
    expect(wrapper.text()).toContain('注文書番号')
    expect(wrapper.text()).toContain('オーダーID/物件ID')
    expect(wrapper.text()).toContain('顧客名')
    expect(wrapper.text()).toContain('工事名')
    expect(wrapper.text()).toContain('枝番号')

    // 金額情報セクション
    expect(wrapper.text()).toContain('金額情報')
    expect(wrapper.text()).toContain('適格事業者番号')
    expect(wrapper.text()).toContain('税率')
    expect(wrapper.text()).toContain('請求金額（税込）')
    expect(wrapper.text()).toContain('請求金額（税別）')

    // 請求情報セクション
    expect(wrapper.text()).toContain('請求情報')
    expect(wrapper.text()).toContain('請求の種別')
    expect(wrapper.text()).toContain('科目名')
    expect(wrapper.text()).toContain('請求書番号')
    expect(wrapper.text()).toContain('請求日')
    expect(wrapper.text()).toContain('計上日')
    expect(wrapper.text()).toContain('検収日')

    // 入金方法・期日情報セクション
    expect(wrapper.text()).toContain('入金方法・期日情報')
    expect(wrapper.text()).toContain('入金方法')
    expect(wrapper.text()).toContain('現金入金予定日')
    expect(wrapper.text()).toContain('入金日')
    expect(wrapper.text()).toContain('現金入金確認日')
    expect(wrapper.text()).toContain('でんさい/手形比率')

    // 備考セクション
    expect(wrapper.text()).toContain('備考')

    // 操作ボタン
    expect(wrapper.text()).toContain('キャンセル')
    // ルートに応じて「登録」または「更新」が表示される
    expect(wrapper.text()).toMatch(/登録|更新/)
  })

  it('displays correct category label based on invoice type', async () => {
    // 着手金の場合
    const wrapper1 = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
        modelValue: createMockFormData({ invoiceTypeId: 1 }),
      },
    })
    expect(wrapper1.text()).toContain('未成工事受入金')

    // 中間金の場合
    const wrapper2 = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
        modelValue: createMockFormData({ invoiceTypeId: 2 }),
      },
    })
    // 中間金の場合は科目名が'-'になることを確認するため、
    // 未成工事受入金や完成工事高が表示されないことを確認
    const scientificNameSection = wrapper2.text()
    expect(scientificNameSection).not.toContain('未成工事受入金')
    expect(scientificNameSection).not.toContain('完成工事高')

    // 完了の場合
    const wrapper3 = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
        modelValue: createMockFormData({ invoiceTypeId: 3 }),
      },
    })
    expect(wrapper3.text()).toContain('完成工事高')
  })

  it('shows interim invoice fields when invoice type is 2 (中間金)', async () => {
    const wrapper = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
        modelValue: createMockFormData({ invoiceTypeId: 2 }),
      },
    })

    expect(wrapper.text()).toContain('中間金内訳')
    expect(wrapper.text()).toContain('未成受入相当額（税込）')
    expect(wrapper.text()).toContain('完成出来高相当額（税込）')
    expect(wrapper.text()).toContain('未成受入相当額（税別）')
    expect(wrapper.text()).toContain('完成出来高相当額（税別）')
  })

  it('shows split amount fields when both cash and electronic bill are selected', async () => {
    const wrapper = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
        modelValue: createMockFormData({ paymentMethod: [1, 2] }), // 現金振込 + でんさい
      },
    })

    expect(wrapper.text()).toContain('分割入金内訳')
    expect(wrapper.text()).toContain('現金振込額（税込）')
    expect(wrapper.text()).toContain('でんさい/手形 振込額（税込）')
    expect(wrapper.text()).toContain('現金振込額（税別）')
    expect(wrapper.text()).toContain('でんさい/手形 振込額（税別）')
  })

  it('shows electronic bill/note details when electronic bill or note is selected', async () => {
    const wrapper = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
        modelValue: createMockFormData({ paymentMethod: [2] }), // でんさい
      },
    })

    expect(wrapper.text()).toContain('でんさい/手形詳細')
    expect(wrapper.text()).toContain('発生日')
    expect(wrapper.text()).toContain('サイト')
    expect(wrapper.text()).toContain('支払期日')
    expect(wrapper.text()).toContain('でんさい/手形入金確認日')
  })

  it('emits events correctly', async () => {
    const wrapper = await mountSuspended(Form, {
      props: {
        orders: mockOrders,
        suppliers: mockSuppliers,
      },
    })

    // submit イベントのテスト
    const form = wrapper.find('form')
    await form.trigger('submit')

    const emitted = wrapper.emitted()
    expect(emitted).toHaveProperty('submit')

    // cancel ボタンのテスト
    const cancelButton = wrapper.find('button:contains("キャンセル")')
    if (cancelButton.exists()) {
      await cancelButton.trigger('click')
      expect(emitted).toHaveProperty('cancel')
    }
  })
})
