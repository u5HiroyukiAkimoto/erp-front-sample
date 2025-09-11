export const useCreditCsvStore = defineStore('creditCsv', () => {
  const completeItems = ref<CreditCsvCompletedData[]>([])

  const { mapInvoiceTypeId, mapTaxCategoryFromNumber, mapTaxRateFromNumber } =
    useTransactionMappers()

  const convertApiRecordToFormData = (
    r: CreditCsvTargetRecord
  ): CreditCsvCompletedData => {
    return {
      id: r.order_id || 0,
      orderId: r.order_id ?? null,
      orderCode: r.order_code ?? null,
      constructionName: r.order_name ?? null,
      siteId: r.bill_site_days ? String(r.bill_site_days) : null,

      creditOrderNumber: r.order_number ?? null,
      creditSupplierId: r.supplier_id ?? null,
      creditSupplierName: r.supplier_name ?? null,
      creditCategoryId: r.category_id ?? null,
      creditCategoryName: r.category_name ?? null,
      creditIsSbRelated: null,
      creditQualifiedBusinessNumber: r.qualified_business_number ?? null,
      creditInvoiceAmountPreTax: r.amount_pre_tax ?? null,
      creditInvoiceAmountWithTax: r.amount_with_tax ?? null,
      creditInterimWipReceivedWithTax: r.interim_wip_received_with_tax ?? null,
      creditInterimWipReceivedPreTax: r.interim_wip_received_pre_tax ?? null,
      creditInterimCompletedWorkWithTax:
        r.interim_completed_work_with_tax ?? null,
      creditInterimCompletedWorkPreTax:
        r.interim_completed_work_pre_tax ?? null,
      creditCashAmountWithTax: r.cash_amount_with_tax ?? null,
      creditCashAmountPreTax: r.cash_amount_pre_tax ?? null,
      creditBillAmountWithTax: r.bill_amount_with_tax ?? null,
      creditBillAmountPreTax: r.bill_amount_pre_tax ?? null,
      creditTaxCategory: mapTaxCategoryFromNumber(r.tax_category),
      creditTaxRate: mapTaxRateFromNumber(r.tax_rate),
      creditRecordingDate: r.recording_date ?? null,
      creditInvoiceDate: r.invoice_date ?? null,
      creditInvoiceNumber: String(r.invoice_number ?? '') || null,
      creditAcceptanceDate: r.acceptance_date ?? null,
      creditExpectedPaymentDate: r.expected_credit_date ?? null,
      creditInvoiceTypeId: mapInvoiceTypeId(r.invoice_type) ?? null,
      creditBranchCode: r.branch_code ?? null,
      creditElectronicBill: null,
      creditBillIssueDate: r.bill_issue_date ?? null,
      creditBillSiteDays: r.bill_site_days ?? null,
      creditBillDueDate: r.bill_due_date ?? null,
      creditBillRatio: r.bill_ratio ?? null,
      creditEmployeeId: r.employee_id ?? null,
      creditEmployeeNumber: r.employee_number ?? null,
      creditLastName: r.employee_last_name ?? r.employee_last_name ?? null,
      creditFirstName: r.employee_first_name ?? null,
      creditEmail: r.email ?? null,
      creditNote: r.remarks ?? null,
      creditUpdatedAt: null,
    }
  }

  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const response = await post<{ url: string; job_id: string }>(
      '/v1/credit/csv/jobs/upload-url',
      payload
    )
    return {
      url: response.url,
      jobId: response.job_id,
    }
  }

  // completeItems 更新
  const getUploadTargetRecords = async (jobId: string) => {
    const response = await get<GetCreditCsvJobResultResponse>(
      `/v1/credit/csv/jobs/${jobId}/result`
    )

    // target_records を camelCase に変換して completeItems にセット
    if (response.target_records && Array.isArray(response.target_records)) {
      const converted = response.target_records.map(convertApiRecordToFormData)
      completeItems.value = converted
    }
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const response = await get<GetCreditCsvJobResultResponse>(
      `/v1/credit/csv/jobs/${jobId}/result`
    )
    return {
      jobId: response.job_id,
      status: response.status,
      errorDetail: response.error_detail,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  return {
    completeItems,
    getUploadUrl,
    getUploadTargetRecords,
    getUploadResult,
  }
})
