import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

export const useDebitCategory = () => {
  const convertDebitCategoryToNumbers = (
    debitCategory: GetDebitApiResponse['debit_method']
  ): number[] => {
    const paymentMethod: number[] = []

    if (debitCategory === 'CASH') {
      paymentMethod.push(CASH_NUM)
    } else if (debitCategory === 'ELECTRONIC_BILL') {
      paymentMethod.push(ERMC_NUM)
    } else if (debitCategory === 'BILL') {
      paymentMethod.push(NOTE_PAYMENT_NUM)
    } else if (debitCategory === 'CASH_AND_BILL') {
      paymentMethod.push(CASH_NUM, NOTE_PAYMENT_NUM)
    } else if (debitCategory === 'CASH_AND_ELECTRONIC_BILL') {
      paymentMethod.push(CASH_NUM, ERMC_NUM)
    }

    return paymentMethod
  }

  const convertDebitCategoryToString = (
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
    convertDebitCategoryToNumbers,
    convertDebitCategoryToString,
  }
}
