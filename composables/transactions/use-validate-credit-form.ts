import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

// 常に必須の項目
const BASE_REQUIRED_FIELDS: (keyof TransactionCreditFormData)[] = [
  'orderNumber',
  'orderId',
  'supplierId',
  'constructionName',
  'amountPreTax',
  'taxRate',
  'amountWithTax',
  'invoiceNumber',
  'invoiceDate',
  'recordingDate',
  'invoiceTypeId',
  'paymentMethod',
  'acceptanceDate',
]

const CONDITIONAL_REQUIRED_FIELDS_MAP = {
  expectedCreditDate: [CASH_NUM] as const, // 現金入金予定日
  billIssueDate: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // 発生日
  siteData: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // サイト
  billDueDate: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // 支払期日
  billRatio: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // 比率
} as const satisfies Record<
  keyof Pick<
    TransactionCreditFormData,
    | 'billIssueDate'
    | 'siteData'
    | 'billDueDate'
    | 'billRatio'
    | 'expectedCreditDate'
  >,
  readonly number[]
>

// 中間金の場合に必須となるフィールド
const INTERIM_REQUIRED_FIELDS: (keyof TransactionCreditFormData)[] = [
  'interimWipReceivedWithTax',
  'interimWipReceivedPreTax',
  'interimCompletedWorkWithTax',
  'interimCompletedWorkPreTax',
]

// 現金+でんさい/手形の場合に必須となるフィールド
const SPLIT_PAYMENT_REQUIRED_FIELDS: (keyof TransactionCreditFormData)[] = [
  'cashAmountWithTax',
  'cashAmountPreTax',
  'billAmountWithTax',
  'billAmountPreTax',
]

type RequiredLabelKeys =
  | 'orderNumber'
  | 'orderId'
  | 'supplierId'
  | 'constructionName'
  | 'amountPreTax'
  | 'taxRate'
  | 'amountWithTax'
  | 'invoiceNumber'
  | 'invoiceDate'
  | 'recordingDate'
  | 'expectedCreditDate'
  | 'invoiceTypeId'
  | 'paymentMethod'
  | 'billRatio'
  | 'acceptanceDate'
  | 'siteData'
  | 'billIssueDate'
  | 'billDueDate'
  | 'interimWipReceivedWithTax'
  | 'interimWipReceivedPreTax'
  | 'interimCompletedWorkWithTax'
  | 'interimCompletedWorkPreTax'
  | 'cashAmountWithTax'
  | 'cashAmountPreTax'
  | 'billAmountWithTax'
  | 'billAmountPreTax'

const FIELD_LABELS: Record<
  keyof Pick<TransactionCreditFormData, RequiredLabelKeys>,
  string
> = {
  orderNumber: '注文書番号',
  orderId: 'オーダーID/物件ID',
  supplierId: '顧客名',
  constructionName: '工事名',
  amountPreTax: '請求金額（税別）',
  taxRate: '税率',
  amountWithTax: '請求金額（税込）',
  invoiceNumber: '請求書番号',
  invoiceDate: '請求日',
  recordingDate: '計上日',
  expectedCreditDate: '現金入金予定日',
  invoiceTypeId: '請求の種別',
  paymentMethod: '入金方法',
  billRatio: 'でんさい/手形比率',
  acceptanceDate: '検収日',
  siteData: 'サイト',
  billIssueDate: '発生日',
  billDueDate: '支払期日',
  interimWipReceivedWithTax: '中間金内 未成受入相当額（税込）',
  interimWipReceivedPreTax: '中間金内 未成受入相当額（税別）',
  interimCompletedWorkWithTax: '中間金内 完成出来高相当額（税込）',
  interimCompletedWorkPreTax: '中間金内 完成出来高相当額（税別）',
  cashAmountWithTax: '現金振込額（税込）',
  cashAmountPreTax: '現金振込額（税別）',
  billAmountWithTax: 'でんさい/手形 振込額（税込）',
  billAmountPreTax: 'でんさい/手形 振込額（税別）',
}

export const useValidateCreditForm = () => {
  const validate = (formData: Ref<TransactionCreditFormData>) => {
    const errors: string[] = []
    const selectedPaymentMethods = formData.value.paymentMethod

    // 支払い方法の判定
    const hasCash = selectedPaymentMethods.includes(CASH_NUM)
    const hasERMCOrBill =
      selectedPaymentMethods.includes(ERMC_NUM) ||
      selectedPaymentMethods.includes(NOTE_PAYMENT_NUM)
    const isSplitPayment =
      hasCash && hasERMCOrBill && selectedPaymentMethods.length === 2
    const isInterimInvoice = formData.value.invoiceTypeId === 2

    // ====================================
    // 1. 基本必須項目のバリデーション
    // ====================================
    validateRequiredFields(formData, errors)

    // ====================================
    // 2. 金額フィールドの形式チェック
    // ====================================
    validateAmountFormat(formData, errors)

    // ====================================
    // 3. 条件付き必須項目のバリデーション
    // ====================================
    validateConditionalRequiredFields(formData, selectedPaymentMethods, errors)

    // ====================================
    // 4. 中間金特有のバリデーション
    // ====================================
    if (isInterimInvoice) {
      validateInterimRequiredFields(formData, errors)
      validateInterimAmountConsistency(formData, errors)
    }

    // ====================================
    // 5. 分割入金特有のバリデーション
    // ====================================
    if (isSplitPayment) {
      validateSplitPaymentRequiredFields(formData, errors)
      validateSplitPaymentAmountConsistency(formData, errors)
    }

    return errors
  }

  // ====================================
  // バリデーション関数群
  // ====================================

  /**
   * 基本必須項目のバリデーション
   */
  const validateRequiredFields = (
    formData: Ref<TransactionCreditFormData>,
    errors: string[]
  ) => {
    for (const field of BASE_REQUIRED_FIELDS) {
      const value =
        formData.value[
          field as keyof Pick<
            TransactionCreditFormData,
            (typeof BASE_REQUIRED_FIELDS)[number]
          >
        ]

      if (
        value === '' ||
        value === null ||
        (Array.isArray(value) && value.length === 0)
      ) {
        const label = FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field
        errors.push(label)
      }
    }
  }

  /**
   * 金額フィールドの形式チェック（整数のみ許可）
   */
  const validateAmountFormat = (
    formData: Ref<TransactionCreditFormData>,
    errors: string[]
  ) => {
    const amountFields = [
      { field: 'amountPreTax', label: '請求金額（税別）' },
      { field: 'amountWithTax', label: '請求金額（税込）' },
    ] as const

    for (const { field, label } of amountFields) {
      const value = formData.value[field]
      if (value !== null && value !== 0) {
        const numValue = Number(value)
        if (!isNaN(numValue) && numValue % 1 !== 0) {
          errors.push(`${label}は整数で入力してください`)
        }
      }
    }
  }

  /**
   * 条件付き必須項目のバリデーション（入金方法に応じて）
   */
  const validateConditionalRequiredFields = (
    formData: Ref<TransactionCreditFormData>,
    selectedPaymentMethods: number[],
    errors: string[]
  ) => {
    for (const field in CONDITIONAL_REQUIRED_FIELDS_MAP) {
      const key = field as keyof typeof CONDITIONAL_REQUIRED_FIELDS_MAP
      const requiredForMethods = CONDITIONAL_REQUIRED_FIELDS_MAP[key]

      const isFieldRequired = requiredForMethods.some((method) =>
        selectedPaymentMethods.includes(method)
      )

      if (isFieldRequired) {
        const value = formData.value[key as keyof TransactionCreditFormData]
        if (
          value === '' ||
          value === '-' ||
          value === null ||
          value === 0 ||
          (Array.isArray(value) && value.length === 0)
        ) {
          const label =
            FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field
          errors.push(label)
        }
      }
    }
  }

  /**
   * 中間金の必須項目バリデーション
   */
  const validateInterimRequiredFields = (
    formData: Ref<TransactionCreditFormData>,
    errors: string[]
  ) => {
    const isInterimInvoice = formData.value.invoiceTypeId === 2

    for (const field of INTERIM_REQUIRED_FIELDS) {
      const value = formData.value[field]
      const numValue = Number(value)

      // valueが空または数値でない
      if (value === null || value === '' || isNaN(numValue)) {
        const label = FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field
        errors.push(label)
        continue
      }

      // 中間金以外を選択で数値が0
      if (!isInterimInvoice && numValue === 0) {
        const label = FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field
        errors.push(label)
      }
    }
  }

  /**
   * 中間金の金額整合性チェック
   * 未成受入相当額 + 完成出来高相当額 = 請求金額（税込・税別それぞれ）
   */
  const validateInterimAmountConsistency = (
    formData: Ref<TransactionCreditFormData>,
    errors: string[]
  ) => {
    const wipReceivedWithTax =
      Number(formData.value.interimWipReceivedWithTax) || 0
    const completedWorkWithTax =
      Number(formData.value.interimCompletedWorkWithTax) || 0
    const wipReceivedPreTax =
      Number(formData.value.interimWipReceivedPreTax) || 0
    const completedWorkPreTax =
      Number(formData.value.interimCompletedWorkPreTax) || 0
    const amountWithTax = Number(formData.value.amountWithTax) || 0
    const amountPreTax = Number(formData.value.amountPreTax) || 0

    // 税込金額の整合性チェック
    const totalInterimWithTax = wipReceivedWithTax + completedWorkWithTax
    if (totalInterimWithTax !== amountWithTax) {
      errors.push('中間金内訳の税込金額の合計が請求金額（税込）と一致しません')
    }

    // 税別金額の整合性チェック
    const totalInterimPreTax = wipReceivedPreTax + completedWorkPreTax
    if (totalInterimPreTax !== amountPreTax) {
      errors.push('中間金内訳の税別金額の合計が請求金額（税別）と一致しません')
    }
  }

  /**
   * 分割入金の必須項目バリデーション
   */
  const validateSplitPaymentRequiredFields = (
    formData: Ref<TransactionCreditFormData>,
    errors: string[]
  ) => {
    for (const field of SPLIT_PAYMENT_REQUIRED_FIELDS) {
      const value = formData.value[field]
      const numValue = Number(value)
      if (value === null || value === '' || numValue === 0 || isNaN(numValue)) {
        const label = FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field
        errors.push(label)
      }
    }
  }

  /**
   * 分割入金の金額整合性チェック
   * 現金振込額 + でんさい/手形振込額 = 請求金額（税込・税別それぞれ）
   */
  const validateSplitPaymentAmountConsistency = (
    formData: Ref<TransactionCreditFormData>,
    errors: string[]
  ) => {
    const cashAmountWithTax = Number(formData.value.cashAmountWithTax) || 0
    const billAmountWithTax = Number(formData.value.billAmountWithTax) || 0
    const cashAmountPreTax = Number(formData.value.cashAmountPreTax) || 0
    const billAmountPreTax = Number(formData.value.billAmountPreTax) || 0
    const amountWithTax = Number(formData.value.amountWithTax) || 0
    const amountPreTax = Number(formData.value.amountPreTax) || 0

    // 税込金額の整合性チェック
    const totalSplitWithTax = cashAmountWithTax + billAmountWithTax
    if (totalSplitWithTax !== amountWithTax) {
      errors.push(
        '分割入金内訳の税込金額の合計が請求金額（税込）と一致しません'
      )
    }

    // 税別金額の整合性チェック
    const totalSplitPreTax = cashAmountPreTax + billAmountPreTax
    if (totalSplitPreTax !== amountPreTax) {
      errors.push(
        '分割入金内訳の税別金額の合計が請求金額（税別）と一致しません'
      )
    }
  }

  return { validate }
}
