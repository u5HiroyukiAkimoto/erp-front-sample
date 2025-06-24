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
  'invoiceType',
  'categoryId',
  'paymentMethod',
  'acceptanceDate',
]

const CONDITIONAL_REQUIRED_FIELDS_MAP = {
  expectedCreditDate: [CASH_NUM] as const, // 入金予定日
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
  | 'invoiceType'
  | 'categoryId'
  | 'paymentMethod'
  | 'billRatio'
  | 'acceptanceDate'
  | 'siteData'
  | 'billIssueDate'
  | 'billDueDate'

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
  expectedCreditDate: '入金予定日',
  invoiceType: '請求の種別',
  categoryId: '科目名',
  paymentMethod: '入金方法',
  billRatio: '比率',
  acceptanceDate: '検収日',
  siteData: 'サイト',
  billIssueDate: '発生日',
  billDueDate: '支払期日',
}

export const useValidateCreditForm = () => {
  const validate = (formData: Ref<TransactionCreditFormData>) => {
    const errors: string[] = []

    // 基本的な必須項目のバリデーション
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
        if (field in FIELD_LABELS) {
          errors.push(FIELD_LABELS[field as keyof typeof FIELD_LABELS])
        } else {
          errors.push(field)
        }
      }
    }

    // 金額フィールドの小数点チェック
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
          value === '-' ||
          value === null ||
          value === 0 ||
          (Array.isArray(value) && value.length === 0)
        ) {
          errors.push(FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field)
        }
      }
    }
    return errors
  }

  return { validate }
}
