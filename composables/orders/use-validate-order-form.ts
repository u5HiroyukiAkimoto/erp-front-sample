import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'

// 必須項目の定義
const REQUIRED_FIELDS: (keyof OrdersEditData)[] = [
  'code',
  'name',
  'constructionStatusId',
  'employeeId',
  'acceptancePlannedMonth',
]

// フィールドのラベル定義
const FIELD_LABELS: Record<
  keyof Pick<
    OrdersEditData,
    | 'code'
    | 'name'
    | 'constructionStatusId'
    | 'employeeId'
    | 'acceptancePlannedMonth'
  >,
  string
> = {
  code: 'オーダーID',
  name: '工事名',
  constructionStatusId: 'オーダーステータス',
  employeeId: '担当者',
  acceptancePlannedMonth: '検収予定月',
}

export const useValidateOrderForm = () => {
  const validate = (formData: Ref<OrdersEditData>) => {
    const errors: string[] = []

    // 必須項目のバリデーション
    for (const field of REQUIRED_FIELDS) {
      const value = formData.value[field]

      // constructionStatusIdの場合は0も無効値として扱う
      if (field === 'constructionStatusId') {
        if (
          value === '' ||
          value === null ||
          value === undefined ||
          value === 0
        ) {
          errors.push(FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field)
        }
      } else {
        if (value === '' || value === null || value === undefined) {
          errors.push(FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field)
        }
      }
    }

    // プロジェクト名の必須チェック（ネストされたオブジェクト）
    if (!formData.value.projectId) {
      errors.push('プロジェクト名')
    }

    return errors
  }

  return { validate }
}
