export type TableItem = {
  id: string
  code: string
  type: '入金' | '出金'
  department: string
  project: string
  siteId: string
  orderId: string
  constructionName: string
  creditSupplierName: string
  creditOrderNumber: string
  creditInvoiceAmountPreTax: string
  creditInvoiceAmountWithTax: string
  creditTaxCategory: string
  creditTaxRate: string
  creditInvoiceNumber: string
  creditInvoiceDate: string
  creditAcceptanceDate: string
  creditRecordingDate: string
  creditExpectedPaymentDate: string
  creditCategoryName: string
  creditIsSbRelated: string
  creditElectronicBill: string
  creditNote: string
  creditUpdatedAt: string
  paymentSupplierName: string
  paymentQualifiedBusinessNumber: string
  paymentCategoryName: string
  paymentAmountPreTax: string
  paymentAmountWithTax: string
  paymentTaxCategory: string
  paymentTaxRate: string
  paymentRecordingDate: string
  paymentExpectedDate: string
  paymentElectronicBill: string
  paymentNote: string
  paymentUpdatedAt: string
}
