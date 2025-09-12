import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

/**
 * credit_category 変換ユーティリティ composable
 * - convertCreditCategoryToNumbers: API の文字列 -> フロントの number[]
 * - convertCreditCategoryToString: フロントの number[] -> API の文字列
 */
export const useCreditCategory = () => {
  const convertCreditCategoryToNumbers = (
    creditCategory: GetCreditApiResponse['credit_method']
  ): number[] => {
    const paymentMethod: number[] = []

    if (creditCategory === 'CASH') {
      paymentMethod.push(CASH_NUM)
    } else if (creditCategory === 'ELECTRONIC_BILL') {
      paymentMethod.push(ERMC_NUM)
    } else if (creditCategory === 'BILL') {
      paymentMethod.push(NOTE_PAYMENT_NUM)
    } else if (creditCategory === 'CASH_AND_BILL') {
      paymentMethod.push(CASH_NUM, NOTE_PAYMENT_NUM)
    } else if (creditCategory === 'CASH_AND_ELECTRONIC_BILL') {
      paymentMethod.push(CASH_NUM, ERMC_NUM)
    }

    return paymentMethod
  }

  const convertCreditCategoryToString = (
    paymentMethod: number[]
  ): PaymentCategory | '' => {
    const hasCash = paymentMethod.includes(CASH_NUM)
    const hasERMC = paymentMethod.includes(ERMC_NUM)
    const hasNotePayment = paymentMethod.includes(NOTE_PAYMENT_NUM)

    if (hasCash && hasNotePayment && !hasERMC) {
      return 'CASH_AND_BILL'
    }
    if (hasCash && hasERMC && !hasNotePayment) {
      return 'CASH_AND_ELECTRONIC_BILL'
    }
    if (hasCash && !hasERMC && !hasNotePayment) {
      return 'CASH'
    }
    if (!hasCash && hasERMC && !hasNotePayment) {
      return 'ELECTRONIC_BILL'
    }
    if (!hasCash && !hasERMC && hasNotePayment) {
      return 'BILL'
    }
    return ''
  }

  return {
    convertCreditCategoryToNumbers,
    convertCreditCategoryToString,
  }
}
