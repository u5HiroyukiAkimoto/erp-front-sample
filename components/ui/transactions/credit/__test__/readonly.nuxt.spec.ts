// @noErrors
import { it, expect, describe } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Readonly from '~/components/ui/transactions/credit/readonly.vue'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

const createMockFormData = (
  overrides: Partial<TransactionCreditFormData> = {}
): TransactionCreditFormData => ({
  orderNumber: 'ORD-001',
  orderId: '1',
  orderCode: 'MTI-001',
  supplierId: '1',
  supplierName: '株式会社テスト',
  constructionName: 'テスト工事',
  branchCode: '001',
  taxCategory: null,
  qualifiedBusinessNumber: '1234567890123',
  taxRate: 'STANDARD_10',
  amountWithTax: 110000,
  amountPreTax: 100000,
  invoiceTypeId: 1,
  invoiceNumber: 'INV-001',
  invoiceDate: '2023-10-01',
  recordingDate: '2023-10-31',
  acceptanceDate: '2023-11-30',
  paymentMethod: [1],
  expectedCreditDate: '2023-12-15',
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
  remarks: 'テスト備考',
  categoryId: 1,
  ...overrides,
})

describe('UiTransactionsCreditReadonly', () => {
  it('renders all sections correctly', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData(),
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

    // 備考セクション
    expect(wrapper.text()).toContain('備考')

    // 操作ボタン
    expect(wrapper.text()).toContain('削除')
    expect(wrapper.text()).toContain('編集')
  })

  it('displays correct data values', async () => {
    const mockData = createMockFormData({
      orderNumber: 'TEST-12345',
      supplierName: '株式会社テスト会社',
      constructionName: 'テスト建設工事',
      amountWithTax: 550000,
      amountPreTax: 500000,
      invoiceNumber: 'INV-TEST-001',
      remarks: 'これはテスト用の備考です',
    })

    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: mockData,
      },
    })

    expect(wrapper.text()).toContain('TEST-12345')
    expect(wrapper.text()).toContain('株式会社テスト会社')
    expect(wrapper.text()).toContain('テスト建設工事')
    expect(wrapper.text()).toContain('550,000')
    expect(wrapper.text()).toContain('500,000')
    expect(wrapper.text()).toContain('INV-TEST-001')
    expect(wrapper.text()).toContain('これはテスト用の備考です')
  })

  it('displays correct category label based on invoice type', async () => {
    // 着手金の場合（invoiceTypeId: 1, categoryId: 1）
    const wrapper1 = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          invoiceTypeId: 1,
          categoryId: 1,
        }),
      },
    })
    expect(wrapper1.text()).toContain('未成工事受入金')

    // 完了の場合（invoiceTypeId: 3, categoryId: 2）
    const wrapper2 = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          invoiceTypeId: 3,
          categoryId: 2,
        }),
      },
    })
    expect(wrapper2.text()).toContain('完成工事高')
  })

  it('shows interim invoice section when invoice type is 2', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          invoiceTypeId: 2,
          interimWipReceivedWithTax: 300000,
          interimCompletedWorkWithTax: 200000,
          interimWipReceivedPreTax: 272727,
          interimCompletedWorkPreTax: 181818,
        }),
      },
    })

    expect(wrapper.text()).toContain('中間金内訳')
    expect(wrapper.text()).toContain('未成受入相当額（税込）')
    expect(wrapper.text()).toContain('完成出来高相当額（税込）')
    expect(wrapper.text()).toContain('未成受入相当額（税別）')
    expect(wrapper.text()).toContain('完成出来高相当額（税別）')
    expect(wrapper.text()).toContain('300,000')
    expect(wrapper.text()).toContain('200,000')
    expect(wrapper.text()).toContain('272,727')
    expect(wrapper.text()).toContain('181,818')
  })

  it('shows split amount section when split amounts are set', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          cashAmountWithTax: 300000,
          billAmountWithTax: 250000,
          cashAmountPreTax: 272727,
          billAmountPreTax: 227273,
        }),
      },
    })

    expect(wrapper.text()).toContain('分割入金内訳')
    expect(wrapper.text()).toContain('現金振込額（税込）')
    expect(wrapper.text()).toContain('でんさい/手形 振込額（税込）')
    expect(wrapper.text()).toContain('現金振込額（税別）')
    expect(wrapper.text()).toContain('でんさい/手形 振込額（税別）')
    expect(wrapper.text()).toContain('300,000')
    expect(wrapper.text()).toContain('250,000')
    expect(wrapper.text()).toContain('272,727')
    expect(wrapper.text()).toContain('227,273')
  })

  it('shows electronic bill/note details when applicable', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          billIssueDate: '2023-10-15',
          billDueDate: '2023-12-15',
          siteData: 60,
        }),
      },
    })

    expect(wrapper.text()).toContain('でんさい/手形詳細')
    expect(wrapper.text()).toContain('発生日')
    expect(wrapper.text()).toContain('サイト')
    expect(wrapper.text()).toContain('支払期日')
    expect(wrapper.text()).toContain('2023/10/15')
    expect(wrapper.text()).toContain('2023/12/15')
    expect(wrapper.text()).toContain('60日')
  })

  it('formats dates correctly', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          invoiceDate: '2023-10-01',
          recordingDate: '2023-10-31',
          acceptanceDate: '2023-11-30',
          expectedCreditDate: '2023-12-15',
        }),
      },
    })

    expect(wrapper.text()).toContain('2023/10/01')
    expect(wrapper.text()).toContain('2023/10/31')
    expect(wrapper.text()).toContain('2023/11/30')
    expect(wrapper.text()).toContain('2023/12/15')
  })

  it('emits events correctly', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData(),
      },
    })

    // 削除ボタンのテスト
    const deleteButton = wrapper.find(
      '[data-test="delete-button"], button:contains("削除")'
    )
    if (deleteButton.exists()) {
      await deleteButton.trigger('click')
      const emitted = wrapper.emitted()
      expect(emitted).toHaveProperty('delete')
    }

    // 編集ボタンのテスト
    const editButton = wrapper.find(
      '[data-test="edit-button"], button:contains("編集")'
    )
    if (editButton.exists()) {
      await editButton.trigger('click')
      const emitted = wrapper.emitted()
      expect(emitted).toHaveProperty('toEditPage')
    }
  })

  it('hides sections when data is not present', async () => {
    const wrapper = await mountSuspended(Readonly, {
      props: {
        modelValue: createMockFormData({
          invoiceTypeId: 1, // 中間金以外
          remarks: '', // 備考なし
          cashAmountWithTax: null, // 分割入金なし
          billAmountWithTax: null,
          billIssueDate: '', // でんさい/手形詳細なし
          billDueDate: '',
        }),
      },
    })

    // 中間金セクションが表示されないことを確認
    expect(wrapper.text()).not.toContain('中間金内訳')

    // 分割入金セクションが表示されないことを確認
    expect(wrapper.text()).not.toContain('分割入金内訳')

    // でんさい/手形詳細セクションが表示されないことを確認
    expect(wrapper.text()).not.toContain('でんさい/手形詳細')
  })
})
