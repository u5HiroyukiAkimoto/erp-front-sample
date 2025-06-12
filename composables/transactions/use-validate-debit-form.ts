import type { TransactionDebitFormData } from '@/components/containers/transactions/types'

// FIXME: 必須項目の精査
export const REQUIRED_FIELDS = [
  'orderNumber',
  'orderId',
  'payeeName',
  'categoryName',
  'amountExTax',
  'amountIncTax',
  'taxRate',
  'expectedCreditDate',
  'paymentMethod',
  'paymentRatio',
  'siteData',
] as (keyof TransactionDebitFormData)[]

// FIXME: ラベルの精査
export const FIELD_LABELS = {
  orderNumber: '注文番号',
  orderId: 'オーダーID',
  categoryName: '科目名',
  payeeName: '受取人名',
  amountExTax: '支払金額（税別）',
  amountIncTax: '支払金額（税込）',
  taxRate: '税率',
  expectedCreditDate: '支払期日',
  paymentMethod: '支払方法',
  paymentRatio: '支払比率',
  siteData: 'サイトデータ',
  remarks: '備考',
} as Record<(typeof REQUIRED_FIELDS)[number], string>

export const useValidateDebitForm = () => {
  const validate = (formData: Readonly<Ref<TransactionDebitFormData>>) => {
    const errors: string[] = []
    for (const field of REQUIRED_FIELDS) {
      // FIXME: 条件式が変更になる
      // 'siteData' と 'paymentRatio' と 'expectedCreditDate' は特定の条件下でのみ必須
      if (
        field === 'siteData' ||
        field === 'paymentRatio' ||
        field === 'expectedCreditDate'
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
      if (!formData.value.expectedCreditDate) {
        errors.push(FIELD_LABELS.expectedCreditDate || 'expectedCreditDate')
      }
    }
    return errors
  }

  return { validate }
}
