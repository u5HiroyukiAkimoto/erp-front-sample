import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

// 常に必須の項目
const BASE_REQUIRED_FIELDS = [
  'orderNumber',
  'orderId',
  'customerName',
  'constructionName',
  'amountExTax',
  'taxRate',
  'amountIncTax',
  'qualifiedBusinessNumber',
  'invoiceNumber',
  'invoiceDate',
  'recordingDate',
  'expectedCreditDate',
  'invoiceType',
  'categoryId',
  'paymentMethod',
] as const

const CONDITIONAL_REQUIRED_FIELDS_MAP = {
  expectedCreditDate: [CASH_NUM] as const, // 入金予定日
  occurrenceDate: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // 発生日
  siteData: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // サイト
  paymentDueDate: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // 支払期日
  paymentRatio: [ERMC_NUM, NOTE_PAYMENT_NUM] as const, // 比率
} as const satisfies Record<
  keyof Pick<
    TransactionCreditFormData,
    | 'occurrenceDate'
    | 'siteData'
    | 'paymentDueDate'
    | 'paymentRatio'
    | 'expectedCreditDate'
  >,
  readonly number[]
>

const FIELD_LABELS: Record<string, string> = {
  orderNumber: '注文書番号',
  orderId: 'オーダーID/物件ID',
  customerName: '顧客名',
  constructionName: '工事名',
  amountExTax: '請求金額（税別）',
  taxRate: '税率',
  amountIncTax: '請求金額（税込）',
  qualifiedBusinessNumber: '適格事業者番号',
  invoiceNumber: '請求書番号',
  invoiceDate: '請求日',
  recordingDate: '計上日',
  expectedCreditDate: '入金予定日',
  invoiceType: '請求の種別',
  categoryId: '科目名',
  paymentMethod: '入金方法',
  paymentRatio: '支払比率',
  inspectionDate: '検収日',
  siteData: 'サイト日',
  occurrenceDate: '発生日', // 追加
  paymentDueDate: '支払期日', // 追加
}

export const useValidateCreditForm = () => {
  const validate = (formData: Ref<TransactionCreditFormData>) => {
    const errors: string[] = []

    // 基本的な必須項目のバリデーション
    for (const field of BASE_REQUIRED_FIELDS) {
      const value = formData.value[field as keyof TransactionCreditFormData]
      if (
        value === '' ||
        value === null ||
        (Array.isArray(value) && value.length === 0)
      ) {
        errors.push(FIELD_LABELS[field] || field)
      }
    }

    // 条件付き必須項目のバリデーション
    const selectedPaymentMethods = formData.value.paymentMethod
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
          value === null ||
          // value === 0 のチェックを削除 (siteData, paymentRatio も同様)
          (Array.isArray(value) && value.length === 0)
        ) {
          errors.push(FIELD_LABELS[field] || field)
        }
      }
    }
    return errors
  }

  return { validate }
}
