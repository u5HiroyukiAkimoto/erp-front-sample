import type { UnpaidItem } from '@/components/containers/reports/edit/unpaid/types'
import type { CreateUnpaidForm } from '@/stores/reports/edit/unpaid/types'

// 必須項目の定義
const REQUIRED_FIELDS: (keyof CreateUnpaidForm)[] = [
  'payeeId',
  'expectedAmount',
  'categoryId',
  'dueDate',
  'reason',
]

// フィールドのラベル定義
const FIELD_LABELS: Record<
  keyof Pick<
    CreateUnpaidForm,
    'payeeId' | 'expectedAmount' | 'categoryId' | 'dueDate' | 'reason'
  >,
  string
> = {
  payeeId: '未払いID',
  expectedAmount: '取引先名',
  categoryId: '予定金額',
  dueDate: '実際の金額',
  reason: 'カテゴリID',
}

/**
 * 未払い項目のバリデーション用composable
 */
export const useUnpaidValidation = () => {
  /**
   * 個別項目のバリデーションルール
   */
  const validationRules = {
    payeeId: (value: number | null) =>
      (value && typeof value === 'number' && !isNaN(value)) ||
      '発注先を入力してください',
    expectedAmount: (value: number) =>
      value > 0 || '0より大きい金額を入力してください',
    actualAmount: (value: number) =>
      value >= 0 || '0以上の金額を入力してください',
    dueDate: (value: string) => !!value || '入金予定月を選択してください',
    reason: (value: string) => !!value.trim() || '理由を入力してください',
  }

  /**
   * 単一の未払い項目のバリデーション
   */
  const validateUnpaidItem = (item: UnpaidItem) => {
    const errors: string[] = []

    // 発注先
    const payeeIdResult = validationRules.payeeId(item.payeeId)
    if (payeeIdResult !== true) {
      errors.push(payeeIdResult)
    }

    // 金額
    const expectedAmountResult = validationRules.expectedAmount(
      item.expectedAmount
    )
    if (expectedAmountResult !== true) {
      errors.push(expectedAmountResult)
    }

    // 入金予定月
    const dueDateResult = validationRules.dueDate(item.dueDate)
    if (dueDateResult !== true) {
      errors.push(dueDateResult)
    }

    // 理由
    const reasonResult = validationRules.reason(item.reason)
    if (reasonResult !== true) {
      errors.push(reasonResult)
    }

    return {
      isValid: errors.length === 0,
      errors,
    }
  }

  /**
   * 未払い項目配列全体のバリデーション
   */
  const validateUnpaidItems = (items: UnpaidItem[]) => {
    if (items.length === 0) {
      return {
        isValid: false,
        errors: ['少なくとも1つの未払い項目を追加してください'],
        itemErrors: [],
      }
    }

    const itemErrors: Array<{ isValid: boolean; errors: string[] }> = []
    let hasError = false

    for (const item of items) {
      const result = validateUnpaidItem(item)
      itemErrors.push(result)
      if (!result.isValid) {
        hasError = true
      }
    }

    return {
      isValid: !hasError,
      errors: hasError ? ['入力内容に不備があります'] : [],
      itemErrors,
    }
  }

  const useValidateUnpaidForm = (formData: Ref<CreateUnpaidForm[]>) => {
    const errors: string[] = []

    formData.value.forEach((item) => {
      for (const field of REQUIRED_FIELDS) {
        if (field === 'isEditable') continue
        const value = item[field]
        if (value === '' || value === null || value === undefined) {
          errors.push(FIELD_LABELS[field as keyof typeof FIELD_LABELS] || field)
        }
      }
    })

    return errors
  }

  return {
    validationRules,
    validateUnpaidItem,
    validateUnpaidItems,
    useValidateUnpaidForm,
  }
}
