export type ReportDebitApiResponse = {
  created_at: string
  summary: {
    amount_with_tax: number
    offset_amount: number
    mutual_aid_amount: number
    subtracted_amount: number
  }
  details: {
    id: number
    no: number
    department_id: number
    department_name: string
    has_mutual_aid: boolean
    category_id: number
    category_name: string
    supplier_id: number
    supplier_code: number
    supplier_name: string
    amount_with_tax: number
    offset_amount: number | null
    mutual_aid_amount: number | null
    subtracted_amount: number
    expected_debit_date: string
    remarks: string
  }[]
}

export type ReportCreditApiResponse = {
  created_at: string
  summary: {
    amount_with_tax: number
  }
  details: {
    id: number
    no: number
    department_id: number
    department_name: string
    supplier_id: number
    supplier_name: string
    amount_with_tax: number
    expected_credit_date: string
    remarks: string
  }[]
}

type AmountDataType = {
  amount_pre_tax: number
  amount_with_tax: number
}

type DetailsDataType = {
  id: number
  no: number
  department_id: number
  department_name: string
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

export type ReportAmountApiResponse = {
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

// 作成・更新のリクエスト型
export type UpdateReportDebitRequest = {
  id: number
  offset_amount: number
  mutual_aid_amount: number
  remarks: string
}[]

export type UpdateReportCreditRequest = {
  id: number
  amount_with_tax: number
  remarks: string
}[]

export type UpdateReportDebitAmountRequest = {
  id: number
  amount_with_tax: number
  remarks: string
}[]
