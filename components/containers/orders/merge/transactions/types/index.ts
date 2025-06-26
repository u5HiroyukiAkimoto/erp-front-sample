export type TableItem = {
  id: string
  code: string
  type: '入金' | '出金'
  department: string
  project: string
  siteId: string
  orderId: string
  constructionName: string
  supplierName: string
  invoiceAmountPreTax: string
  recordingDate: string
}
