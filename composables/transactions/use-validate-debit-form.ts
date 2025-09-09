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
  'invoiceIssueDate',
  'recordingDate',
]

// 条件付き必須項目は廃止。支払予定日は常に必須とするため、単純化する。

// ラベルの定義
const FIELD_LABELS: Record<string, string> = {
  orderNumber: '注文書番号',
  orderId: 'オーダーID',
  supplierId: '支払先',
  categoryId: '科目名',
  amountPreTax: '支払金額（税別）',
  amountWithTax: '支払金額（税込）',
  taxRate: '税率',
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

    // 支払予定日は常に必須
    const expected = formData.value.expectedDebitDate
    if (expected === '' || expected === null) {
      errors.push(FIELD_LABELS.expectedDebitDate)
    }

    // でんさい/手形関連フィールドは任意とする（入力があれば基本的な非空チェックを行う）
    const optionalBillFields: (keyof TransactionDebitFormData)[] = [
      'billIssueDate',
      'siteData',
      'billDueDate',
      'billRatio',
    ]

    for (const field of optionalBillFields) {
      const value = formData.value[field]
      if (
        value !== '' &&
        value !== null &&
        !(Array.isArray(value) && value.length === 0)
      ) {
        // 入力がある場合、ゼロでないことを確認（サイトや比率を0で許容する場合は緩和する）
        if (typeof value === 'number' && value === 0) {
          // 0 を許容しない場合はエラー扱いにする必要があるが、現状は許容とするためスキップ
        }
      }
    }

    return errors
  }

  return { validate }
}
