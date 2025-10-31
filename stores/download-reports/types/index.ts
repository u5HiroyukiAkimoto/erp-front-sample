export type DownloadReportDebitData = {
  itemNum: number
  isMutualAid: boolean
  category: string
  payee: string
  billingAmount: number
  offsetAmount: number
  mutualAidFee: number
  netAmount: number
  paymentDueDate: string
  remarks: string
}

export type DownloadReportCreditData = {
  itemNum: number
  companyName: string
  mtiBillingAmount: number
  paymentDueDate: string
  remarks: string
}

export type DownloadReportAmountData = {
  itemNum: number
  isMutualAid: boolean
  category: string
  payee: string
  billingAmountTaxIncluded: number
  billingAmountTaxExcluded: number
  paymentDueDate: string
  remarks: string
}

export type SupplierFormData = Omit<
  SupplierData,
  'id' | 'createdAt' | 'updatedAt'
>
