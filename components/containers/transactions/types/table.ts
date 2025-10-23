import type { InvoiceTypeId } from '@/components/containers/transactions/types'
import type {
  TaxRate,
  TaxCode,
  DebitTaxCategory,
  DebitTaxCategoryValue,
  CreditTaxCategory,
  CreditTaxCategoryValue,
  PaymentCategory,
} from '~/stores/transactions/types/api'

export type TransactionsTableItem = {
  id: string
  type: '入金' | '出金'
  departmentId: number
  departmentCode: number | string
  department: string
  projectId: number
  project: string
  projectCode: string
  orderId: number
  code: string
  constructionName: string
  siteId: string
  creditOrderNumber: string | null
  creditSupplierId: number | null
  creditSupplierName: string | null
  creditCategoryId: number | null
  creditCategoryCode: number | null
  creditCategoryName: string | null
  creditIsSbRelated: boolean | null // 〇:✕
  creditQualifiedBusinessNumber: string | null
  creditInvoiceAmountPreTax: number | null // .toLocaleString()
  creditInvoiceAmountWithTax: number | null // .toLocaleString()
  creditInterimWipReceivedWithTax: number | null // 中間金内 未成受入相当額（税込）
  creditInterimWipReceivedPreTax: number | null // 中間金内 未成受入相当額（税別）
  creditInterimCompletedWorkWithTax: number | null // 中間金内 完成出来高相当額（税込）
  creditInterimCompletedWorkPreTax: number | null // 中間金内 完成出来高相当額（税別）
  creditCashAmountWithTax: number | null // 現金振込額（税込）
  creditCashAmountPreTax: number | null // 現金振込額（税別）
  creditBillAmountWithTax: number | null // でんさい/手形 振込額（税込）
  creditBillAmountPreTax: number | null // でんさい/手形 振込額（税別）
  creditTaxCategory: CreditTaxCategory | null
  creditTaxCategoryValue: CreditTaxCategoryValue | null
  creditTaxRate: TaxRate | null
  creditTaxCode: TaxCode | null
  creditRecordingDate: string | null
  creditInvoiceDate: string | null
  creditInvoiceNumber: string | null
  creditInvoiceTypeId: InvoiceTypeId | null
  creditBranchCode: string | null
  creditAcceptanceDate: string | null
  creditExecutedPaymentDate: string | null
  creditExpectedPaymentDate: string | null
  creditElectronicBill: PaymentCategory | null
  creditBillIssueDate: string | null
  creditBillSiteDays: number | null
  creditBillDueDate: string | null
  creditBillRatio: number | null
  creditEmployeeId: number | null
  creditEmployeeNumber: number | null
  creditLastName: string | null
  creditFirstName: string | null
  creditEmail: string | null
  creditNote: string | null
  creditUpdatedAt: string | null // !null => dayjs(c.updated_at).format('YYYY/MM/DD HH:mm')
  paymentOrderNumber: string | null
  paymentSupplierName: string | null
  paymentSupplierId: number | null
  paymentCategoryId: number | null
  paymentCategoryCode: number | null
  paymentCategoryName: string | null
  paymentIsSbRelated: boolean | null // 〇:✕
  paymentQualifiedBusinessNumber: string | null
  paymentAmountPreTax: number | null // .toLocaleString()
  paymentAmountWithTax: number | null // .toLocaleString()
  paymentTaxCategory: DebitTaxCategory | null
  paymentTaxCategoryValue: DebitTaxCategoryValue | null
  paymentTaxRate: TaxRate | null
  paymentTaxCode: TaxCode | null
  paymentRecordingDate: string | null
  paymentInvoiceIssueDate: string | null
  paymentInvoiceNumber: string | null
  paymentExpectedDate: string | null
  paymentBillIssueDate: string | null
  paymentBillSiteDays: number | null
  paymentBillDueDate: string | null
  paymentBillRatio: number | null
  paymentEmployeeId: number | null
  paymentEmployeeNumber: number | null
  paymentLastName: string | null
  paymentFirstName: string | null
  paymentEmail: string | null
  paymentNote: string | null
  paymentUpdatedAt: string | null // !null => dayjs(d.updated_at).format('YYYY/MM/DD HH:mm')
  createdAt: string
  viewNumber: number // ソート用のid
}
