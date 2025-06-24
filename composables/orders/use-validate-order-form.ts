import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'

// 必須項目の定義
const REQUIRED_FIELDS: (keyof OrdersEditData)[] = [
  'code',
  'name',
  'constructionStatus',
  'managerName',
  'isSbRelated',
]

// フィールドのラベル定義
const FIELD_LABELS: Record<
  keyof Pick<
    OrdersEditData,
    'code' | 'name' | 'constructionStatus' | 'managerName' | 'isSbRelated'
  >,
  string
> = {
  code: 'オーダーID',
  name: '工事名',
  constructionStatus: '工事の状態',
  managerName: '担当者',
  isSbRelated: 'SB関連工事か否か',
}

export const useValidateOrderForm = () => {
  const validate = (formData: Ref<OrdersEditData>) => {
    const errors: string[] = []

    // 必須項目のバリデーション
    for (const field of REQUIRED_FIELDS) {
      const value = formData.value[field]
      if (value === '' || value === null || value === undefined) {
        errors.push(FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field)
      }
    }

    // サイトIDの必須チェック（ネストされたオブジェクト）
    if (!formData.value.site?.code || formData.value.site.code === '') {
      errors.push('サイトID')
    }

    // プロジェクト名の必須チェック（ネストされたオブジェクト）
    if (!formData.value.project?.name || formData.value.project.name === '') {
      errors.push('プロジェクト名')
    }

    return errors
  }

  return { validate }
}
