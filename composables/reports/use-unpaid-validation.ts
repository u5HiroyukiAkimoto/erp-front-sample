import type { UnpaidItem } from '@/components/containers/reports/edit/unpaid/types'

/**
 * 未払い項目のバリデーション用composable
 */
export const useUnpaidValidation = () => {
  /**
   * 個別項目のバリデーションルール
   */
  const validationRules = {
    payeeName: (value: string) => !!value.trim() || '発注先を入力してください',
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
    const payeeNameResult = validationRules.payeeName(item.payeeName)
    if (payeeNameResult !== true) {
      errors.push(payeeNameResult)
    }

    // 金額
    const expectedAmountResult = validationRules.expectedAmount(
      item.expectedAmount
    )
    if (expectedAmountResult !== true) {
      errors.push(expectedAmountResult)
    }

    // 実清算計上金額
    const actualAmountResult = validationRules.actualAmount(item.actualAmount)
    if (actualAmountResult !== true) {
      errors.push(actualAmountResult)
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

  return {
    validationRules,
    validateUnpaidItem,
    validateUnpaidItems,
  }
}
