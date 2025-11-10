export type ReportDebitData = {
  createdAt: string
  summary: {
    amountWithTax: number
    offsetAmount: number
    mutualAidAmount: number
    subtractedAmount: number
  }
  details: {
    id: number
    no: number
    departmentId: number
    departmentName: string
    hasMutualAid: boolean
    categoryId: number
    categoryName: string
    supplierId: number
    supplierCode: number
    supplierName: string
    amountWithTax: number
    offsetAmount: number | null
    mutualAidAmount: number | null
    subtractedAmount: number
    expectedDebitDate: string
    remarks: string
  }[]
}

export type ReportCreditData = {
  createdAt: string
  summary: {
    amountWithTax: number
  }
  details: {
    id: number
    no: number
    departmentId: number
    departmentName: string
    supplierId: number
    supplierName: string
    amountWithTax: number
    expectedCreditDate: string
    remarks: string
  }[]
}

type AmountDataType = {
  amountPreTax: number
  amountWithTax: number
}

type DetailsDataType = {
  id: number
  no: number
  departmentId: number
  departmentName: string
  hasMutualAid: boolean
  categoryId: number
  categoryName: string
  supplierId: number
  supplierCode: number
  supplierName: string
  amountPreTax: number
  amountWithTax: number
  expectedDebitDate: string
  remarks: string
}

export type ReportAmountData = {
  createdAt: string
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
    amountOfOutsourcing: number
    amountOfMaterials: number
    amountOfAdvance: number
    amount: number
    sbAmountOfOutsourcing: number
    sbAmountOfMaterials: number
    sbAmountOfAdvance: number
    sbAmount: number
    notSbAmountOfOutsourcing: number
    notSbAmountOfMaterials: number
    notSbAmountOfAdvance: number
    notSbAmount: number
  }
}

// export type SupplierFormData = Omit<
//   SupplierData,
//   'id' | 'createdAt' | 'updatedAt'
// >
