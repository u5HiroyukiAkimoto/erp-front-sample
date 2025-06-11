import type { TransactionDebitFormData } from '@/components/containers/transactions/types'

// FIXME: 必須項目の精査
export const REQUIRED_FIELDS = [
  'orderNumber',
  'orderId',
  'payeeName',
  'subjectName',
  'amountExTax',
  'amountIncTax',
  'taxRate',
  'paymentDueDate',
  'paymentMethod',
  'paymentRatio',
  'siteData',
] as (keyof TransactionDebitFormData)[]

// FIXME: ラベルの精査
export const FIELD_LABELS = {
  orderNumber: '注文番号',
  orderId: 'オーダーID',
  subjectName: '科目名',
  payeeName: '受取人名',
  amountExTax: '支払金額（税別）',
  amountIncTax: '支払金額（税込）',
  taxRate: '税率',
  paymentDueDate: '支払期日',
  paymentMethod: '支払方法',
  paymentRatio: '支払比率',
  siteData: 'サイトデータ',
  remarks: '備考',
} as Record<(typeof REQUIRED_FIELDS)[number], string>

export const useValidateDebitForm = (
  formData: Readonly<Ref<TransactionDebitFormData>>
) => {
  const validate = () => {
    const errors: string[] = []
    for (const field of REQUIRED_FIELDS) {
      // FIXME: 条件式が変更になる
      // 'siteData' と 'paymentRatio' と 'paymentDueDate' は特定の条件下でのみ必須
      if (
        field === 'siteData' ||
        field === 'paymentRatio' ||
        field === 'paymentDueDate'
      ) {
        continue
      }
      const value = formData.value[field]
      if (
        value === '' ||
        value === null ||
        (Array.isArray(value) && value.length === 0)
      ) {
        errors.push(FIELD_LABELS[field] || field)
      }
    }

    // paymentMethodで’でんさい’や’手形’が選択されている場合の追加バリデーション
    if (
      formData.value.paymentMethod.includes('でんさい') ||
      formData.value.paymentMethod.includes('手形')
    ) {
      if (formData.value.siteData === null || formData.value.siteData === 0) {
        errors.push(FIELD_LABELS.siteData || 'siteData')
      }
      if (
        formData.value.paymentRatio === null ||
        formData.value.paymentRatio === 0
      ) {
        errors.push(FIELD_LABELS.paymentRatio || 'paymentRatio')
      }
    }
    // 手形が選択されている場合、支払期日も必須
    if (formData.value.paymentMethod.includes('手形')) {
      if (!formData.value.paymentDueDate) {
        errors.push(FIELD_LABELS.paymentDueDate || 'paymentDueDate')
      }
    }
    return errors
  }

  return { validate }
}
