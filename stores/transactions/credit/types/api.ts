/**
 * CSVアップロード処理の対象レコード（各行）
 */
export type CreditCsvTargetRecord = {
  supplier_id: number
  supplier_name: string
  order_id: number
  order_code: string
  order_name: string
  category_id: number
  category_code: number
  category_name: string
  order_number: string
  branch_code: string
  amount_pre_tax: number
  amount_with_tax: number
  interim_wip_received_with_tax: number | null
  interim_wip_received_pre_tax: number | null
  interim_completed_work_with_tax: number | null
  interim_completed_work_pre_tax: number | null
  tax_category: CreditTaxCategory
  tax_rate: TaxRate | null
  tax_code: number
  qualified_business_number: string
  invoice_date: string
  invoice_number: number
  acceptance_date: string
  recording_date: string
  credit_date: string | null
  expected_credit_date: string | null
  invoice_type: number
  credit_method: PaymentCategory
  cash_amount_with_tax: number | null
  cash_amount_pre_tax: number | null
  bill_amount_with_tax: number | null
  bill_amount_pre_tax: number | null
  bill_issue_date: string | null
  bill_site_days: number | null
  bill_due_date: string | null
  bill_ratio: number | null
  bill_credit_date: string | null
  employee_id: number
  employee_number: number
  employee_last_name: string
  employee_first_name: string
  email: string
  remarks: string
}

/**
 * GET /credit/csv/jobs/{job_id}/result のレスポンス型
 */
export type GetCreditCsvJobResultResponse = GetUploadStatusResponse & {
  target_records: CreditCsvTargetRecord[]
}
