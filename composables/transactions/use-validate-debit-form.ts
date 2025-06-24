import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'

// 必須項目の定義
const BASE_REQUIRED_FIELDS: (keyof TransactionDebitFormData)[] = [
  'orderNumber',
  'orderId',
  'supplierId',
  'categoryId',
  'amountPreTax',
  'amountWithTax',
  'taxRate',
  'paymentMethod',
  'invoiceIssueDate',
  'recordingDate',
]

// 条件付き必須項目と、それらが必須となる条件を定義
const CONDITIONAL_REQUIRED_FIELDS_MAP = {
  expectedDebitDate: [CASH_NUM], // 支払予定日
  billIssueDate: [ERMC_NUM, NOTE_PAYMENT_NUM], // 発生日
  siteData: [ERMC_NUM, NOTE_PAYMENT_NUM], // サイト
  billDueDate: [ERMC_NUM, NOTE_PAYMENT_NUM], // 支払期日
  billRatio: [ERMC_NUM, NOTE_PAYMENT_NUM], // 比率
} as const satisfies Record<string, number[]>

// ラベルの定義
const FIELD_LABELS: Record<string, string> = {
  orderNumber: '注文書番号',
  orderId: 'オーダーID',
  supplierId: '支払先',
  categoryId: '科目名',
  amountPreTax: '支払金額（税別）',
  amountWithTax: '支払金額（税込）',
  taxRate: '税率',
  paymentMethod: '支払方法',
  expectedDebitDate: '支払予定日',
  billIssueDate: '発生日',
  siteData: 'サイト',
  billDueDate: '支払期日',
  billRatio: '比率',
  remarks: '備考',
  invoiceIssueDate: '請求日',
  recordingDate: '計上日',
}

export const useValidateDebitForm = () => {
  const validate = (formData: Readonly<Ref<TransactionDebitFormData>>) => {
    const errors: string[] = []

    // 基本的な必須項目のバリデーション
    for (const field of BASE_REQUIRED_FIELDS) {
      const value = formData.value[field]
      if (
        value === '' ||
        value === null ||
        (Array.isArray(value) && value.length === 0)
      ) {
        errors.push(FIELD_LABELS[field] || field)
      }
    }

    // 金額フィールドの小数点チェック
    const amountFields = [
      { field: 'amountPreTax', label: '支払金額（税別）' },
      { field: 'amountWithTax', label: '支払金額（税込）' },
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
        const value = formData.value[key as keyof TransactionDebitFormData]
        if (
          value === '' ||
          value === '-' ||
          value === null ||
          value === 0 ||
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
