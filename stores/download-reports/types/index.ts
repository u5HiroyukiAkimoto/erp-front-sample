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

type AmountDataType = {
  amount_pre_tax: number
  amount_with_tax: number
}

type DetailsDataType = {
  id: number
  no: number
  has_mutual_aid: boolean
  category_id: number
  category_name: string
  supplier_id: number
  supplier_code: number
  supplier_name: string
  amount_pre_tax: number
  amount_with_tax: number
  expected_debit_date: string
  remarks: string
}

export type DownloadReportAmountData = {
  created_at: string
  outsourcing: {
    summary: AmountDataType
    details: DetailsDataType[]
  }
  materials: {
    summary: AmountDataType
    details: DetailsDataType[]
  }
  advance: {
    summary: AmountDataType
    details: DetailsDataType[]
  }
  summary: {
    amount_of_outsourcing: number
    amount_of_materials: number
    amount_of_advance: number
    amount: number
    sb_amount_of_outsourcing: number
    sb_amount_of_materials: number
    sb_amount_of_advance: number
    sb_amount: number
    not_sb_amount_of_outsourcing: number
    not_sb_amount_of_materials: number
    not_sb_amount_of_advance: number
    not_sb_amount: number
  }
}

// export type SupplierFormData = Omit<
//   SupplierData,
//   'id' | 'createdAt' | 'updatedAt'
// >
