/**
 * CSVアップロード処理の対象レコード（各行） - 出金
 */
export type DebitCsvTargetRecord = {
  supplier_id: number
  supplier_name: string
  order_id: number
  order_code: string
  order_name: string
  category_id: number
  category_code: number
  category_name: string
  order_number: string
  amount_pre_tax: number
  amount_with_tax: number
  tax_category: DebitTaxCategory
  tax_rate: TaxRate | null
  tax_code: number
  qualified_business_number: string
  invoice_issue_date: string
  invoice_number: number
  recording_date: string
  debit_date: string | null
  expected_debit_date: string | null
  debit_method: PaymentCategory
  bill_issue_date: string | null
  bill_site_days: number | null
  bill_due_date: string | null
  bill_ratio: number | null
  employee_id: number
  employee_last_name: string
  employee_first_name: string
  remarks: string
}

/**
 * GET /debits/csv/jobs/{job_id}/result のレスポンス型
 */
export type GetDebitCsvJobResultResponse = GetUploadStatusResponse & {
  target_records: DebitCsvTargetRecord[]
}
