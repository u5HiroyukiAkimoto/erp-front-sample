import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

const REQUIRED_FIELDS = [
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
  'categoryName',
  'paymentMethod',
  // 'paymentRatio', // 条件付き必須
  // 'inspectionDate', // 条件付き必須
  // 'siteData', // 条件付き必須
] as (keyof TransactionCreditFormData)[]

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
  categoryName: '科目名',
  paymentMethod: '入金方法',
  paymentRatio: '支払比率',
  inspectionDate: '検収日',
  siteData: 'サイト日',
} as Record<(typeof REQUIRED_FIELDS)[number], string>

export const useValidateCreditForm = () => {
  const validate = (formData: Ref<TransactionCreditFormData>) => {
    const errors: string[] = []
    for (const field of REQUIRED_FIELDS) {
      const value = formData.value[field as keyof TransactionCreditFormData]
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
    if (
      formData.value.invoiceType === '完成' &&
      !formData.value.inspectionDate
    ) {
      errors.push(FIELD_LABELS.inspectionDate || 'inspectionDate')
    }
    return errors
  }

  return { validate }
}
